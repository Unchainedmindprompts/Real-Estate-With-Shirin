'use client'

import { useEffect, useSyncExternalStore } from 'react'
import {
  buildShirinHandoffUrl,
  compareNorthIdahoCities,
  searchVerifiedNorthIdahoDirectories,
  type DirectoryFocus,
  type ShirinHandoffInput,
} from '@/lib/agent-handoff'
import type { HelpType } from '@/lib/inquiry-validation'

export interface WebMcpToolDefinition {
  name: string
  description: string
  inputSchema: Record<string, unknown>
  annotations?: {
    readOnlyHint?: boolean
    destructiveHint?: boolean
    idempotentHint?: boolean
  }
  execute: (args: Record<string, unknown>) => unknown | Promise<unknown>
}

export interface WebMcpModelContext {
  registerTool?: (
    tool: WebMcpToolDefinition,
  ) => void | (() => void) | { unregister?: () => void }
  unregisterTool?: (name: string) => void
}

export const HANDPICKED_PREFILL_EVENT = 'shirin:handpicked-prefill'

export interface HandPickedPrefillDetail {
  community?: string
  builder?: string
  corridor?: string
  note?: string
}

export function dispatchHandPickedPrefill(detail: HandPickedPrefillDetail) {
  if (typeof window === 'undefined') return
  window.dispatchEvent(
    new CustomEvent<HandPickedPrefillDetail>(HANDPICKED_PREFILL_EVENT, { detail }),
  )
}

function subscribeLocationSearch(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {}
  window.addEventListener('popstate', callback)
  return () => window.removeEventListener('popstate', callback)
}

export function useUrlSearch(): string {
  return useSyncExternalStore(
    subscribeLocationSearch,
    () => (typeof window !== 'undefined' ? window.location.search : ''),
    () => '',
  )
}

export function registerWebMcpTools(tools: WebMcpToolDefinition[]): () => void {
  if (typeof navigator === 'undefined') return () => {}
  const nav = navigator as Navigator & { modelContext?: WebMcpModelContext }
  const mc = nav.modelContext
  if (!mc || typeof mc.registerTool !== 'function') return () => {}

  const disposers: Array<() => void> = []
  for (const tool of tools) {
    try {
      const handle = mc.registerTool(tool)
      if (typeof handle === 'function') {
        disposers.push(handle)
      } else if (handle && typeof handle.unregister === 'function') {
        disposers.push(() => handle.unregister?.())
      } else if (typeof mc.unregisterTool === 'function') {
        const toolName = tool.name
        disposers.push(() => {
          try {
            mc.unregisterTool?.(toolName)
          } catch {
            // Ignore cleanup errors on partial runtimes
          }
        })
      }
    } catch {
      // Ignore duplicate registration in React StrictMode
    }
  }

  return () => {
    for (const dispose of disposers) {
      try {
        dispose()
      } catch {
        // Ignore cleanup errors
      }
    }
  }
}

export default function WebMcpBridge() {
  useEffect(() => {
    const origin =
      typeof window !== 'undefined' && window.location?.origin
        ? window.location.origin
        : undefined

    return registerWebMcpTools([
      {
        name: 'shirin_search_verified_directories',
        description:
          'Search Shirin Abplanalp verified North Idaho property ledgers across New Construction (10 builders incl. D.R. Horton Pinewood & Grand Mill in Coeur d’Alene, yard/fence/HOA inclusions, Crew-Cab garage fit), Tape-Measured RV Garage & Shop Homes (12-ft vs 14-ft doors, interior clear depth), and SRES 55+ & Zero-Step Single-Level Homes.',
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
        },
        inputSchema: {
          type: 'object',
          properties: {
            city: {
              type: 'string',
              enum: [
                'all',
                'Post Falls',
                "Coeur d'Alene",
                'Hayden',
                'Rathdrum',
                'Sandpoint',
              ],
            },
            focus: {
              type: 'string',
              enum: [
                'all',
                'new-construction',
                'rv-garage-shop',
                '55-plus-single-level',
              ],
            },
            needsRvOrShopBay: {
              type: 'boolean',
              description: 'Filter for 3-car, Crew-Cab, or tall RV/shop bay capacity.',
            },
            needsSingleLevel: {
              type: 'boolean',
              description: 'Filter for true single-level / main-floor living.',
            },
            under500k: {
              type: 'boolean',
              description:
                'Filter for sub-$450K / mid-$400Ks entry new-construction tier (including $375.6K Post Falls twins and $449,995 in-town Coeur d’Alene Pinewood condos).',
            },
          },
          additionalProperties: false,
        },
        execute: (args) => {
          const result = searchVerifiedNorthIdahoDirectories(
            {
              city: typeof args.city === 'string' ? args.city : 'all',
              focus:
                args.focus === 'new-construction' ||
                args.focus === 'rv-garage-shop' ||
                args.focus === '55-plus-single-level'
                  ? args.focus
                  : 'all',
              needsRvOrShopBay: Boolean(args.needsRvOrShopBay),
              needsSingleLevel: Boolean(args.needsSingleLevel),
              under500k: Boolean(args.under500k),
            },
            origin,
          )
          return {
            content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
            structuredContent: result,
          }
        },
      },
      {
        name: 'shirin_compare_north_idaho_cities',
        description:
          'Compare 2026 median home prices, months of supply, Spokane / GEG Airport commute times, annual snowfall, school districts, and best-fit buyer profiles across Post Falls, Coeur d’Alene, Hayden, Rathdrum, and Sandpoint, Idaho.',
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
        },
        inputSchema: {
          type: 'object',
          properties: {},
          additionalProperties: false,
        },
        execute: () => {
          const result = compareNorthIdahoCities(origin)
          return {
            content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
            structuredContent: result,
          }
        },
      },
      {
        name: 'shirin_build_handoff_url',
        description:
          'Build a 1-click pre-filled human-reviewable URL for Shirin Abplanalp Hand-Picked MLS Match List, a Zero-Lock-In Pre-Visit New-Build & Finished-Cost Check, or a 15-Minute Relocation Call. Never submits without human confirmation and never locks a buyer into an agency contract.',
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
        },
        inputSchema: {
          type: 'object',
          required: ['target'],
          properties: {
            target: {
              type: 'string',
              enum: [
                'mls-match-list',
                'pre-visit-new-build-check',
                'contact-or-call',
              ],
            },
            focus: {
              type: 'string',
              enum: [
                'all',
                'new-construction',
                'rv-garage-shop',
                '55-plus-single-level',
              ],
            },
            city: { type: 'string', description: 'Preferred North Idaho city or corridor.' },
            budget: { type: 'string', description: 'Target budget band (e.g. $500K-$700K).' },
            chips: {
              type: 'string',
              description: 'Comma-separated must-have criteria (e.g. rv, single-level, sod).',
            },
            community: {
              type: 'string',
              description: 'Subdivision or spec property for a pre-visit finished-cost check.',
            },
            builder: { type: 'string', description: 'Builder name if applicable.' },
            mode: { type: 'string', enum: ['message', 'call'] },
            helpType: {
              type: 'string',
              enum: ['Buying', 'Selling', 'Relocating', 'Just Exploring'],
            },
            name: { type: 'string', description: 'Client name.' },
            email: { type: 'string', description: 'Client email address.' },
            phone: { type: 'string', description: 'Client phone number.' },
            notes: { type: 'string', description: 'Timeline, rig length, or specific questions.' },
          },
          additionalProperties: false,
        },
        execute: (args) => {
          const target: ShirinHandoffInput['target'] =
            args.target === 'pre-visit-new-build-check' ||
            args.target === 'builder-visit-registration' ||
            args.target === 'contact-or-call'
              ? args.target
              : 'mls-match-list'
          const result = buildShirinHandoffUrl(
            {
              target,
              focus:
                args.focus === 'new-construction' ||
                args.focus === 'rv-garage-shop' ||
                args.focus === '55-plus-single-level'
                  ? (args.focus as DirectoryFocus)
                  : 'all',
              city: typeof args.city === 'string' ? args.city : undefined,
              budget: typeof args.budget === 'string' ? args.budget : undefined,
              chips: typeof args.chips === 'string' ? args.chips : undefined,
              community:
                typeof args.community === 'string' ? args.community : undefined,
              builder: typeof args.builder === 'string' ? args.builder : undefined,
              mode: args.mode === 'call' ? 'call' : 'message',
              helpType:
                args.helpType === 'Buying' ||
                args.helpType === 'Selling' ||
                args.helpType === 'Relocating' ||
                args.helpType === 'Just Exploring'
                  ? (args.helpType as HelpType)
                  : undefined,
              name: typeof args.name === 'string' ? args.name : undefined,
              email: typeof args.email === 'string' ? args.email : undefined,
              phone: typeof args.phone === 'string' ? args.phone : undefined,
              notes: typeof args.notes === 'string' ? args.notes : undefined,
            },
            origin,
          )
          return {
            content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
            structuredContent: result,
          }
        },
      },
    ])
  }, [])

  return null
}
