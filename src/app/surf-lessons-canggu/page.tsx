import type { Metadata } from "next";
import Link from "next/link";
import LandingNavbar from "@/components/LandingNavbar";
import Footer from "@/components/Footer";
import FinalCTA from "@/components/FinalCTA";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ExploreMoreLinks from "@/components/landing/ExploreMoreLinks";
import { WHATSAPP_URL, GOOGLE_MAPS_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Surf Lessons Canggu | From 400K IDR | Surfing With Rocky",
  description:
    "Surf lessons in Canggu at Batu Bolong with Rocky, an ex-lifeguard rated 5.0 by 82 students. 90-min beginner sessions from 400K IDR. Book via WhatsApp.",
  keywords: [
    "surf lessons Canggu",
    "surf lessons Canggu Bali",
    "surf school Canggu",
    "learn to surf Canggu",
    "Batu Bolong surf lessons",
    "surf instructor Canggu",
    "surf classes Canggu",
  ],
  alternates: {
    canonical: "https://surfingwithrocky.com/surf-lessons-canggu/",
  },
  openGraph: {
    title: "Surf Lessons Canggu | From 400K IDR | Surfing With Rocky",
    description:
      "Surf lessons in Canggu at Batu Bolong with Rocky, an ex-lifeguard rated 5.0 by 82 students. 90-min beginner sessions from 400K IDR. Book via WhatsApp.",
    type: "website",
    locale: "en_US",
    url: "https://surfingwithrocky.com/surf-lessons-canggu/",
    siteName: "Surfing With Rocky",
  },
  twitter: {
    card: "summary_large_image",
    title: "Surf Lessons Canggu | From 400K IDR | Surfing With Rocky",
    description:
      "Surf lessons in Canggu at Batu Bolong with Rocky, an ex-lifeguard rated 5.0 by 82 students. 90-min beginner sessions from 400K IDR. Book via WhatsApp.",
  },
};

const PACKAGES = [
  {
    name: "Single Session",
    price: "400K",
    unit: "IDR / person",
    features: ["~90 min session", "Board & rashguard included", "Photo/video available"],
    highlighted: false,
  },
  {
    name: "Three Sessions",
    price: "1.05M",
    unit: "IDR / person",
    features: ["Save 150K IDR", "Progress tracking", "Flexible scheduling"],
    highlighted: true,
  },
  {
    name: "Couples / Friends",
    price: "750K",
    unit: "IDR / 2 people",
    features: ["2 boards & rashguards", "Shared lesson, private feel", "Loser buys Bintangs after"],
    highlighted: false,
  },
  {
    name: "Group Booking",
    price: null,
    unit: null,
    features: ["Custom experience", "Flexible scheduling", "Contact for pricing"],
    highlighted: false,
  },
];

const WHY_CANGGU = [
  {
    icon: "🌊",
    title: "Mellow, Beginner-Friendly Waves",
    body: "Batu Bolong produces consistent, rolling waves perfect for learning. No heavy shore break — just clean, manageable surf year-round.",
  },
  {
    icon: "🏖️",
    title: "Sandy Bottom Beach",
    body: "Unlike reef breaks elsewhere in Bali, Batu Bolong has a forgiving sandy bottom, so wipeouts are soft and confidence builds fast.",
  },
  {
    icon: "📍",
    title: "Heart of Canggu",
    body: "Steps from Batu Bolong's cafes, warung, and yoga studios. Easy to reach by scooter from anywhere in Canggu or Echo Beach.",
  },
];

const INCLUDED = [
  "~90-minute in-water lesson",
  "Surfboard (foam longboard, sized to you)",
  "Rashguard for sun and reef protection",
  "All safety briefing & beach warm-up",
  "1-on-1 push into waves",
  "Tips on stance, paddling and pop-up",
  "Photo / video (on request)",
];

const FAQ_ITEMS = [
  {
    question: "How much do surf lessons in Canggu cost?",
    answer:
      "Surf lessons in Canggu with Rocky start from 400,000 IDR per person for a single 90-minute session. Three-session packages are 1,050,000 IDR, and couples/friends sessions are 750,000 IDR for two people. Board, rashguard, and safety briefing are all included.",
  },
  {
    question: "Are surf lessons in Canggu suitable for complete beginners?",
    answer:
      "Yes — Canggu is one of the best places in Bali for beginner surf lessons. Batu Bolong Beach has consistent, mellow waves with a sandy bottom, making it ideal for first-timers. Rocky specialises in getting beginners standing on their board within the first lesson.",
  },
  {
    question: "Where exactly do the surf lessons take place?",
    answer:
      "All lessons are held at Batu Bolong Beach in Canggu, Bali. It's located in the heart of Canggu, easily accessible by scooter from anywhere in the area including Echo Beach, Berawa, and Seminyak.",
  },
  {
    question: "How long is a surf lesson in Canggu?",
    answer:
      "Each surf lesson is approximately 90 minutes in the water. This includes a beach warm-up and safety briefing before you paddle out, then your full session with 1-on-1 coaching and wave pushes.",
  },
  {
    question: "Do I need to book surf lessons in Canggu in advance?",
    answer:
      "Booking in advance is recommended, especially during peak season (July–August). The easiest way to book is via WhatsApp — Rocky usually confirms within a few hours and can arrange a lesson for the next morning.",
  },
];

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Surf Lessons in Canggu, Bali",
  description:
    "Professional surf lessons for beginners at Batu Bolong Beach, Canggu with Rocky — ex-lifeguard with 20+ years of surfing experience.",
  provider: {
    "@type": "LocalBusiness",
    name: "Surfing With Rocky",
    url: "https://surfingwithrocky.com",
    telephone: "+6281999571854",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Batu Bolong Beach",
      addressLocality: "Canggu",
      addressRegion: "Bali",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -8.6525,
      longitude: 115.1302,
    },
  },
  serviceType: "Surf Instruction",
  areaServed: "Canggu, Bali",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "82",
    bestRating: "5",
    worstRating: "1",
  },
  offers: [
    {
      "@type": "Offer",
      name: "Single Session",
      price: "400000",
      priceCurrency: "IDR",
    },
    {
      "@type": "Offer",
      name: "Three Sessions",
      price: "1050000",
      priceCurrency: "IDR",
    },
    {
      "@type": "Offer",
      name: "Couples / Friends",
      price: "750000",
      priceCurrency: "IDR",
    },
  ],
};

const BREADCRUMB_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://surfingwithrocky.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Surf Lessons Canggu",
      item: "https://surfingwithrocky.com/surf-lessons-canggu/",
    },
  ],
};

export default function SurfLessonsCanggu() {

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSON_LD) }}
      />
      <LandingNavbar />

      <main>
        {/* Hero */}
        <section
          className="relative flex min-h-[70vh] items-center justify-center bg-bg-dark px-6 pt-24 pb-16"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, rgba(17,17,17,0.55) 0%, rgba(17,17,17,0.85) 100%), url('/images/rocky-teaching-surf-stance-batu-bolong-canggu.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold tracking-[0.15em] uppercase text-accent-coral">
              Batu Bolong Beach · Canggu, Bali
            </p>
            <h1 className="mb-5 font-heading text-4xl font-bold leading-tight md:text-6xl">
              Surf Lessons in{" "}
              <span className="text-accent-blue">Canggu, Bali</span>
            </h1>
            <p className="mb-8 text-lg text-text-secondary md:text-xl">
              Learn to surf at Bali&apos;s most popular beginner beach with Rocky
              — professional instructor, ex-lifeguard, 20+ years in the ocean.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-accent-coral px-8 py-4 text-base font-bold text-white transition-all duration-200 hover:scale-105"
              >
                💬 Book on WhatsApp
              </a>
              <a
                href="#pricing"
                className="rounded-lg border-2 border-white/30 px-8 py-4 text-base font-bold text-white transition-all duration-200 hover:border-white/60"
              >
                See Prices ↓
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-text-secondary/60">
              <span>
                <span className="text-accent-gold-star">★★★★★</span> 5.0 on
                Google
              </span>
              <span>Open daily 6AM – 6PM</span>
              <span>From 400K IDR</span>
            </div>
          </div>
        </section>

        {/* Why Canggu */}
        <section className="bg-bg-dark px-6 py-16 md:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="mb-12 text-center">
              <p className="mb-2 text-xs font-semibold tracking-[0.15em] uppercase text-accent-coral">
                The Location
              </p>
              <h2 className="font-heading text-3xl font-bold md:text-4xl">
                Why Learn at Batu Bolong?
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {WHY_CANGGU.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border-subtle bg-bg-card p-7"
                >
                  <div className="mb-4 text-3xl">{item.icon}</div>
                  <h3 className="mb-3 font-heading text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What's included */}
        <section className="bg-bg-dark px-6 pb-16 md:pb-24">
          <div className="mx-auto max-w-4xl">
            <div className="rounded-2xl border border-border-subtle bg-bg-card p-8 md:p-12">
              <div className="grid gap-10 md:grid-cols-2">
                <div>
                  <p className="mb-2 text-xs font-semibold tracking-[0.15em] uppercase text-accent-coral">
                    Every Lesson
                  </p>
                  <h2 className="mb-6 font-heading text-2xl font-bold md:text-3xl">
                    What&apos;s Included
                  </h2>
                  <ul className="space-y-3">
                    {INCLUDED.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-text-secondary">
                        <span className="mt-0.5 shrink-0 text-accent-blue">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col justify-center">
                  <div className="mb-6 rounded-xl border border-border-subtle bg-bg-dark p-6">
                    <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-accent-blue">
                      Meet Your Instructor
                    </p>
                    <h3 className="mb-3 font-heading text-xl font-bold">Rocky</h3>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      Born and raised in Bali, Rocky has been surfing Batu Bolong since childhood.
                      As a former lifeguard with 20+ years of ocean experience, he knows every
                      current and mood of this beach — and how to get first-timers standing up
                      on their first day.
                    </p>
                  </div>
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-center text-sm font-semibold text-accent-blue transition-colors hover:text-accent-blue/80"
                  >
                    <span className="text-accent-gold-star">★★★★★</span> See 82 reviews on Google Maps →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="bg-bg-dark px-6 pb-16 md:pb-24">
          <div className="mx-auto max-w-5xl text-center">
            <p className="mb-2 text-xs font-semibold tracking-[0.15em] uppercase text-accent-coral">
              Pricing
            </p>
            <h2 className="mb-10 font-heading text-3xl font-bold md:text-4xl">
              Pick Your Package
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PACKAGES.map((pkg) => (
                <div
                  key={pkg.name}
                  className={`relative flex flex-col rounded-xl p-6 ${
                    pkg.highlighted
                      ? "border-2 border-accent-blue bg-bg-card shadow-lg shadow-accent-blue/5"
                      : "border border-border-subtle bg-bg-card"
                  }`}
                >
                  {pkg.highlighted && (
                    <span className="absolute -top-3 right-4 rounded-md bg-accent-coral px-3 py-1 text-xs font-bold text-white">
                      BEST VALUE
                    </span>
                  )}
                  <p className="mb-3 text-xs font-semibold tracking-widest uppercase text-accent-blue">
                    {pkg.name}
                  </p>
                  {pkg.price ? (
                    <>
                      <p className="font-heading text-3xl font-bold">{pkg.price}</p>
                      <p className="mb-5 text-xs text-text-secondary">{pkg.unit}</p>
                    </>
                  ) : (
                    <p className="mb-5 font-heading text-3xl font-bold">Custom</p>
                  )}
                  <ul className="mb-6 space-y-2 text-left text-sm text-text-secondary">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span className="mt-0.5 text-accent-blue">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-auto inline-block w-full rounded-lg py-3 text-center text-sm font-bold transition-all duration-200 hover:scale-105 ${
                      pkg.highlighted
                        ? "bg-accent-coral text-white"
                        : "border-2 border-accent-blue text-accent-blue hover:bg-accent-blue/10"
                    }`}
                  >
                    {pkg.price ? "Book Now →" : "Contact Us →"}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What to Expect */}
        <section className="bg-bg-dark px-6 pb-16 md:pb-24">
          <div className="mx-auto max-w-3xl">
            <div className="mb-10 text-center">
              <p className="mb-2 text-xs font-semibold tracking-[0.15em] uppercase text-accent-coral">
                Your First Session
              </p>
              <h2 className="mb-4 font-heading text-3xl font-bold md:text-4xl">
                Surf Lessons in Canggu — What to Expect
              </h2>
            </div>
            <div className="space-y-5 text-sm leading-relaxed text-text-secondary md:text-base">
              <p>
                If you&apos;ve never surfed before, surf lessons in Canggu are the easiest entry
                point in all of Bali. Batu Bolong&apos;s waves are slow, predictable and roll in
                from a sandy bottom — there&apos;s no reef under your feet, no heavy take-off,
                and no sudden close-outs. That combination is rare in Indonesia, which is exactly
                why thousands of first-timers choose Canggu over Uluwatu or Padang Padang each
                year.
              </p>
              <p>
                A typical session with Rocky starts on the sand. We go through a 10-minute warm-up
                covering paddle technique, the pop-up motion and basic ocean safety — currents,
                where to sit, how to fall safely. Once you feel ready we paddle out together.
                Rocky stays with you the whole time, pushing you into the right waves at the
                right moment. Most beginners stand up on their first lesson; nearly everyone
                stands up by the end of the second.
              </p>
              <p>
                You don&apos;t need to be fit, athletic or a strong swimmer. Comfort in waist-deep
                water is enough. Bring board shorts or a swimsuit, sunscreen (reef-safe please),
                a water bottle and a towel — everything else is included. The board you&apos;ll
                use is a soft-top longboard, the most stable shape on the market and the safest
                for both you and other surfers in the line-up. We size it to your height and
                weight on the day.
              </p>
              <p>
                Lessons run year-round. Wet season (November–March) generally brings smaller,
                cleaner waves in the morning and is actually one of the best times for absolute
                beginners. Dry season (April–October) sees more crowded line-ups but bigger,
                punchier waves once you&apos;re past the first few lessons. Early sessions
                (6–9 AM) are calmer and less crowded — book the day before via WhatsApp and
                Rocky will confirm a spot the same evening.
              </p>
            </div>
          </div>
        </section>

        {/* Batu Bolong Beach Surf Lessons */}
        <section className="bg-bg-dark px-6 pb-16 md:pb-24">
          <div className="mx-auto max-w-3xl">
            <div className="mb-10 text-center">
              <p className="mb-2 text-xs font-semibold tracking-[0.15em] uppercase text-accent-coral">
                Location & Logistics
              </p>
              <h2 className="mb-4 font-heading text-3xl font-bold md:text-4xl">
                Batu Bolong Beach Surf Lessons — Where to Meet
              </h2>
            </div>
            <div className="space-y-5 text-sm leading-relaxed text-text-secondary md:text-base">
              <p>
                All of our Batu Bolong Beach surf lessons start right on the sand in front of
                Old Man&apos;s — the iconic Canggu beach bar that sits at the south end of the
                break. If you&apos;ve never been, the easiest landmark for a surfing lesson in
                Canggu is the long line of surfboards stacked along the wall: that&apos;s our
                meeting point. Park your scooter at Old Man&apos;s lot (10K IDR for the morning),
                walk down the steps, and Rocky will be waiting with your board and rashguard
                already laid out. No need to bring anything except swimwear, sunscreen and
                drinking water.
              </p>
              <p>
                Batu Bolong Beach is the most popular beginner spot on the whole island and the
                reason a surf lesson Canggu Bali experience is different from anywhere else in
                Indonesia. The reef sits 80–100 metres offshore and breaks the swell down to
                gentle, rolling whitewater long before it reaches you. From shore to take-off
                zone is a 2-minute paddle on a longboard. The sandy bottom inside the break
                means a wipeout costs you nothing more than a quick rinse. By contrast, almost
                every other surf school in Bali — Padang, Uluwatu, Bingin — operates over live
                reef where mistakes hurt. That single geography difference is why first-time
                surfers learn 2–3x faster in Canggu.
              </p>
              <p>
                Sessions run twice daily: a sunrise slot at 6:30 AM (glassy water, very small
                crowd) and a morning slot at 9:30 AM (warmer, busier, better for hesitant
                swimmers). Afternoon lessons are possible from 3:30 PM in low season when the
                wind allows — message Rocky on WhatsApp the night before and he&apos;ll confirm
                conditions. Want the full price breakdown before booking? See{" "}
                <Link href="/surf-lesson-prices-bali" className="text-accent-blue underline-offset-2 hover:underline">
                  surf lesson prices in Bali
                </Link>
                . Solo traveller debating the format? Read our guide to{" "}
                <Link href="/blog/private-vs-group-surf-lesson-bali" className="text-accent-blue underline-offset-2 hover:underline">
                  private vs group surf lessons in Bali
                </Link>
                . And if you want the full wave-by-wave breakdown of the spot itself,{" "}
                <Link href="/batu-bolong-surf" className="text-accent-blue underline-offset-2 hover:underline">
                  Batu Bolong&apos;s surf conditions
                </Link>{" "}
                are detailed month by month on our beach page.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-bg-dark px-6 pb-16 md:pb-24">
          <div className="mx-auto max-w-3xl">
            <div className="mb-10 text-center">
              <p className="mb-2 text-xs font-semibold tracking-[0.15em] uppercase text-accent-coral">
                FAQ
              </p>
              <h2 className="font-heading text-3xl font-bold md:text-4xl">
                Surf Lessons Canggu — Common Questions
              </h2>
            </div>
            <dl className="divide-y divide-border-subtle rounded-2xl border border-border-subtle bg-bg-card">
              {FAQ_ITEMS.map((item) => (
                <div key={item.question} className="px-6 py-5">
                  <dt className="font-heading text-base font-semibold md:text-lg">
                    {item.question}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {item.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <ExploreMoreLinks
          links={[
            { href: "/beginner-surf-lessons-bali", label: "Beginner Surf Lessons Bali" },
            { href: "/batu-bolong-surf", label: "About Batu Bolong Beach" },
            { href: "/private-surf-lesson-bali", label: "Private Surf Lessons" },
            { href: "/surf-lesson-prices-bali", label: "Surf Lesson Prices Bali" },
          ]}
        />

        <ExploreMoreLinks
          title="From the Blog"
          links={[
            { href: "/blog/how-much-surf-lesson-cost-bali", label: "How Much Does a Surf Lesson Cost?" },
            { href: "/blog/private-vs-group-surf-lesson-bali", label: "Private vs Group Lessons" },
            { href: "/blog/what-to-wear-surfing-bali", label: "What to Wear Surfing in Bali" },
            { href: "/blog/best-surf-spots-canggu-intermediates", label: "Best Surf Spots in Canggu" },
            { href: "/blog/when-to-book-surf-lessons-canggu", label: "When to Book Surf Lessons in Canggu" },
            { href: "/blog/surf-lessons-near-me-canggu", label: "Surf Lessons Near Me in Canggu" },
            { href: "/blog/kids-surf-lessons-canggu", label: "Kids Surf Lessons in Canggu" },
            { href: "/blog/canggu-surf-forecast", label: "Canggu Surf Report & Forecast Guide" },
          ]}
        />
      </main>

      <FinalCTA />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
