import Link from 'next/link'
import Image from 'next/image'
import LakesideOpening from './LakesideOpening'
import TownAtlas from './TownAtlas'
import { Reviews, Weekend } from './LifeAndReviews'
import {
  BROKERAGE_NAME,
  LICENSE_SHORT_LABEL,
  PHONE,
  PHONE_DISPLAY,
  CAREER_YEARS_STAT,
  CAREER_YEARS_LABEL,
  CAREER_TRANSACTIONS_STAT,
  CAREER_TRANSACTIONS_LABEL,
  CAREER_TOP_PRODUCER_STAT,
  CAREER_TOP_PRODUCER_LABEL,
} from '@/lib/business'
import { KVCORE_BASE } from '@/lib/idx-search'
import s from './Home.module.css'

export default function FieldGuide({ reviews }: { reviews: { name:string; context:string; quote:string }[] }) {
  return <div className={s.home}>
    <div className={s.revealPair}>
      <LakesideOpening/>
      <section className={s.buyerChapter} id="buying" aria-labelledby="buyer-title">
        <div className={s.buyerPhoto}>
          <Image src="/images/field-guide/townhome-walk.webp" alt="A sidewalk curves past modern townhomes with wood balconies and black railings"
            fill sizes="(max-width: 720px) max(100vw, clamp(345px, 63svh, 630px)), max(54vw, 975px, 137svh)" quality={85}/>
        </div>
        <div className={s.buyerCopy}>
          <p className={s.kicker}><span className={s.shortRule}/>For buyers</p>
          <h2 id="buyer-title">Find your place<br/><i>in North Idaho.</i></h2>
          <p>Would you trade a shorter commute for a few acres? How does that hillside road feel in January? We’ll look past the listing photos and find the homes that fit your day.</p>
          <div className={s.chapterActions}>
            <Link className={s.chapterLink} href="/buyers">Buying with Shirin <span aria-hidden="true">→</span></Link>
            <Link href="/new-construction-directory">North Idaho new construction <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </div>
    <div className={s.revealPair} id="selling">
      <section className={s.sellerChapter} aria-labelledby="seller-title">
        <Image src="/images/field-guide/lake-house-editorial-4k.webp" alt="" fill
          sizes="(max-width: 720px) max(100vw, 978px, 164svh), max(100vw, 1076px, 178svh)" quality={85}/>
        <div className={s.sellerCopy}>
          <p className={s.kicker}><span className={s.shortRule}/>For sellers</p>
          <h2 id="seller-title">Before the sign<br/><i>goes up.</i></h2>
          <p>Which projects are worth doing? What are nearby homes actually selling for? We’ll walk through your home together and build a plan around your timing.</p>
          <div className={s.chapterActions}>
            <Link className={s.chapterLink} href="/sellers">Selling with Shirin <span aria-hidden="true">→</span></Link>
            <Link href="/contact">Discuss your home <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
      <div className={s.storySheet}>
        <section className={s.story} id="meet-shirin" aria-labelledby="story-title">
          <div className={s.portraitWrap}><div className={s.portrait}>
            <Image src="/images/shirin-portrait-2026.png" alt="Shirin Abplanalp" fill sizes="(max-width:700px) 86vw, 37vw"/>
          </div><div className={s.portraitCaption}><span>Shirin Abplanalp</span><span>REALTOR® · SRES®</span></div></div>
          <div className={s.storyCopy}><p className={s.kicker}><span className={s.shortRule}/>Meet Shirin</p>
            <h2 id="story-title">I made the<br/><i>move, too.</i></h2>
            <p>When my family relocated to Post Falls, I wanted to know what life here would feel like on an ordinary day. Which town would fit? What would the drive be like in February?</p>
            <p>Those are the conversations I love having with people who are looking here. Tell me what an ordinary Tuesday looks like for you. That’s where we’ll start.</p>
            <div className={s.signature}>Shirin</div>
            <Link href="/about" className={s.darkTextLink}>More of my story <span aria-hidden="true">→</span></Link>
            <p className={s.broker}>{BROKERAGE_NAME} · {LICENSE_SHORT_LABEL}</p>
          </div>
        </section>
        <div className={s.credentials}><p><strong>{CAREER_YEARS_STAT}</strong> {CAREER_YEARS_LABEL}</p><p><strong>{CAREER_TRANSACTIONS_STAT}</strong> {CAREER_TRANSACTIONS_LABEL}</p><p><strong>{CAREER_TOP_PRODUCER_STAT}</strong> {CAREER_TOP_PRODUCER_LABEL}</p></div>
      </div>
    </div>
    <Reviews reviews={reviews}/>
    <TownAtlas/>
    <section className={s.dispatch} id="start-here" aria-label="Search homes, new construction, buying, and selling">
      <div className={s.dispatchInner}>
        <p className={s.kicker}><span className={s.shortRule}/>Where to start</p>
        <article className={s.dispatchFeature}>
          <div className={s.dispatchFeatureCopy}>
            <p className={s.dispatchTag}><span>Featured Hub</span>North Idaho · 2026 Builder &amp; Spec Directory</p>
            <h3>New construction homes<br/><i>across North Idaho.</i></h3>
            <p>Compare 10 active North Idaho builders and 12 audited spec pockets across Coeur d’Alene, Post Falls, Hayden, Rathdrum, and Sandpoint — from $375,556 twin homes, $414,990+ Crown Reserve detached single-family builds, and $449,995 in-town Coeur d’Alene residences to Spokane River beach condos and 44-ft RV Super-Bay specs.</p>
          </div>
          <div className={s.dispatchFeatureActions}>
            <Link className={s.lightButton} href="/new-construction-directory">
              Explore North Idaho new construction <span aria-hidden="true">→</span>
            </Link>
            <Link className={s.dispatchLink} href="/areas/post-falls-idaho/new-construction">
              Post Falls 10-subdivision hub <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
        <div className={s.dispatchGrid}>
          <article className={s.dispatchCol}>
            <p className={s.dispatchTag}><span>01</span>Search the MLS</p>
            <h3>See what’s<br/><i>on the market.</i></h3>
            <p>Browse live listings across Coeur d’Alene, Post Falls, Hayden, Rathdrum, and Sandpoint — updated directly from the MLS.</p>
            <a className={s.dispatchLink} href={KVCORE_BASE} target="_blank" rel="noopener noreferrer">
              Search North Idaho homes <span aria-hidden="true">↗</span>
            </a>
          </article>
          <article className={s.dispatchCol}>
            <p className={s.dispatchTag}><span>02</span>Buying &amp; relocation</p>
            <h3>Narrow it to<br/><i>the right town.</i></h3>
            <p>Winter roads, wells vs. city water, school boundaries, and honest video walkthroughs when you’re shopping from out of state.</p>
            <Link className={s.dispatchLink} href="/buyers">
              Buying with Shirin <span aria-hidden="true">→</span>
            </Link>
          </article>
          <article className={s.dispatchCol}>
            <p className={s.dispatchTag}><span>03</span>Selling your home</p>
            <h3>Know where<br/><i>your home stands.</i></h3>
            <p>Current neighborhood comps, which prep projects actually pay back, and a pricing plan built around your timing.</p>
            <Link className={s.dispatchLink} href="/sellers">
              Selling with Shirin <span aria-hidden="true">→</span>
            </Link>
          </article>
        </div>
      </div>
    </section>
    <Weekend/>
    <section className={s.contact} id="get-in-touch" aria-labelledby="contact-title"><div className={s.contactPhoto}><Image src="/images/field-guide/sunset-over-the-lake.webp" fill sizes="100vw" alt=""/></div>
      <div className={s.contactInner}><p className={s.kicker}><span className={s.shortRule}/>Get in touch</p><h2 id="contact-title">Let’s talk about<br/><i>your move.</i></h2>
      <div className={s.heroActions}><Link href="/contact" className={s.lightButton}>Contact Shirin <span aria-hidden="true">↗</span></Link><a className={s.lightTextLink} href={'tel:'+PHONE}>{PHONE_DISPLAY}</a></div></div>
    </section>
  </div>
}
