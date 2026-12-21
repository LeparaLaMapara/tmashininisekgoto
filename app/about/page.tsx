import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { profileOpenGraph } from '@/lib/site'
import { JsonLd } from '@/components/seo/json-ld'
import { profilePageSchema, breadcrumbSchema } from '@/lib/schema'
import { LevelSetPlay } from '@/components/about/play/level-set'
import { SOCIAL_LINKS } from '@/lib/data'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Thabang Mashinini-Sekgoto, Lead Data Scientist, AI engineer and applied researcher: his education, his experience across research, telecommunications and financial services, and the open source work of Ubunye AI Ecosystems.',
  alternates: { canonical: '/about' },
  openGraph: profileOpenGraph('/about'),
}

/**
 * The about page, made professional on 2026-12-21 at Thabang's request: a
 * proper headline (his title, not a wish) and his story in a composed,
 * professional register. It keeps the 2026-11-17 rules: what each place
 * taught him, in order, with no figures (numbers and dates live on /resume)
 * and no PhD.
 */

const UBUNYE = 'https://uaie.vercel.app'
const INSTAGRAM = 'https://www.instagram.com/thabanglukhetho/'

/** A few of his own photographs, from the ThabangVision tiles in /public/vision. */
const PHOTOS = [
  { n: '01', alt: 'Clouds and land seen from a plane window' },
  { n: '05', alt: 'The Union Buildings under a deep blue sky' },
  { n: '07', alt: 'Johannesburg against an orange sunset' },
  { n: '13', alt: 'A tower block with yellow balconies' },
  { n: '15', alt: 'A white lighthouse under clouds' },
  { n: '21', alt: 'Curved black arches against a white sky' },
  { n: '31', alt: 'Green hills in the Drakensberg' },
  { n: '34', alt: 'An empty city street with a white centre line' },
  { n: '36', alt: 'A silhouette on a wall against bright yellow' },
  { n: '38', alt: 'A road at golden hour' },
  { n: '42', alt: 'A palm tree under a stormy sky' },
  { n: '46', alt: 'The Wits Great Hall in the snow' },
]


const LINKCLS = 'inline-flex items-center gap-1.5 font-semibold text-synapse-ink underline underline-offset-4 hover:no-underline'

/** Experience, oldest first. No figures here: they live on /resume. */
const PLACES: { place: string; text: string[] }[] = [
  {
    place: 'CSIR',
    text: [
      'I joined the CSIR as a vacation student, working on predictive analytics and decision-support systems for municipalities, including youth unemployment and service delivery: what drives them, what to monitor and where to intervene. It showed me early how data and algorithms can inform public decisions that directly affect people.',
    ],
  },
  {
    place: 'University of the Witwatersrand',
    text: [
      'In the university’s Business Intelligence Services I built analytics and machine learning systems for institutional planning and student success, identifying where students needed support. Because student success also drives government subsidy, the work benefited students and the institution alike. It was the first time a system I built served an entire university. I also ran artificial intelligence and machine learning workshops for students and institutional researchers.',
    ],
  },
  {
    place: 'IBM Research',
    text: [
      'As a Machine Learning Research Scientist I worked with colleagues in the USA, Brazil, China and Japan on petabyte-scale satellite and climate data, combining imagery with tabular data and classical models with neural networks. I saw research move from idea to publication to production in IBM PAIRS, a geospatial platform used by insurers and food security teams worldwide. During COVID-19 I contributed to the Gauteng risk dashboard that the provincial health department used for planning.',
    ],
  },
  {
    place: 'Vodacom',
    text: [
      'As a Senior Data Scientist I built real-time analytics and optimisation for national telecommunications infrastructure. Every tower carries a profile: the customers it serves, the revenue it generates, its backup power needs, and the hospitals, banks and households that depend on it. The data arrived live, noisy and unlabelled, so the work called for filtering and probabilistic methods to quantify uncertainty, mathematical optimisation, and streaming systems I built on Kafka and PyFlink.',
      'I also led a team of graduate data scientists and machine learning engineers: assigning and shaping their work, mentoring them in machine learning and software engineering, and developing how they presented their ideas.',
    ],
  },
  {
    place: 'Absa',
    text: [
      'As Lead Data Scientist I lead a data science capability across technical direction, delivery standards and team development. The largest opportunity was not in the models but in how the team worked. I introduced shared documentation, open planning and regular progress reviews, then the engineering foundations beneath them: automated testing, code review, common standards for building and running models, and pipelines that validate every change.',
      'Ubunye Engine, which grew out of my own research, became the foundation of that platform, and I trained and onboarded the team onto the new way of working.',
    ],
  },
]

function Section({ id, label, children }: { id?: string; label: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-16 sm:mt-20 scroll-mt-28">
      <h2 className="font-mono text-sm text-synapse-ink tracking-widest uppercase mb-5">{label}</h2>
      <div className="space-y-5 text-lg text-ivory/85 leading-relaxed">{children}</div>
    </section>
  )
}

export default function AboutPage() {
  return (
    <div className="min-h-screen px-6 py-24 md:py-32">
      <JsonLd
        data={[
          profilePageSchema({
            path: '/about',
            name: 'About Thabang Mashinini-Sekgoto',
            description:
              'Thabang Mashinini-Sekgoto, Lead Data Scientist, AI engineer and applied researcher: education, experience and open source work.',
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />

      <div className="mx-auto max-w-2xl">
        <header>
          <p className="font-mono text-sm text-muted mb-4">About</p>
          <div className="sign-board px-6 py-7 sm:px-8 sm:py-8">
            <h1 className="font-sign uppercase text-[1.9rem] leading-[1.05] sm:text-5xl text-balance">
              Lead Data Scientist, AI Engineer and Applied Researcher
            </h1>
          </div>
          <p className="mt-10 text-lg sm:text-xl text-ivory/90 leading-relaxed">
            I am a data scientist and AI engineer from Soshanguve, South Africa, with a foundation in the
            physical sciences and applied mathematics. My career spans machine learning research, production
            data platforms and team leadership, across academia, research, telecommunications and financial
            services. I specialise in taking difficult technical problems and turning them into reliable systems
            that people can use.
          </p>
        </header>

        <Section id="learned" label="Education">
          <p>
            I studied physics, chemistry, astronomy, and pure and applied mathematics at the University of the
            Witwatersrand, where I went on to complete my Honours and Masters. My Masters research asked how a
            computer can learn to understand how a shape moves over time. It brought together differential
            equations, computer vision and the recurrent neural networks of the period (LSTMs and GRUs), before
            transformers, and I implemented every method from first principles in NumPy. That research shaped
            how I work: I think in systems and build from the mathematics up.
          </p>
          <LevelSetPlay />
        </Section>

        <Section id="places" label="Experience">
          <dl className="divide-y-2 divide-border border-y-2 border-border">
            {PLACES.map((p) => (
              <div key={p.place} className="py-6">
                <dt className="font-display text-xl font-bold text-ivory mb-3">{p.place}</dt>
                <dd className="space-y-4">
                  {p.text.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
                </dd>
              </div>
            ))}
          </dl>
          <p>
            Across every role, one principle has stayed constant since the CSIR: work closely with the people
            who own the problem, understand what they actually need, and deliver a solution to a high standard.
          </p>
        </Section>

        <Section id="explain" label="Communicating the work">
          <p>
            A solution is only as valuable as people&apos;s ability to understand and use it. I put real effort
            into explaining complex ideas clearly to people outside the field, and seeing someone grasp an idea
            and recognise what it could mean for them is one of the most rewarding parts of my work. That is the
            purpose of my <Link href="/blog" className={LINKCLS}>writing</Link> and{' '}
            <Link href="/talks" className={LINKCLS}>talks</Link>.
          </p>
        </Section>

        <Section id="outside" label="Beyond the day job">
          <p>
            I am the founder of{' '}
            <a href={UBUNYE} target="_blank" rel="noopener noreferrer" className={LINKCLS}>Ubunye AI Ecosystems</a>,
            an open source lab where I build and release tools for data engineering, geospatial analysis and
            artificial intelligence.
          </p>
          <p>
            I am also a photographer, with a focus on architecture, people and landscapes.
          </p>
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="about-photos contact-sheet group mt-2 grid grid-cols-4 sm:grid-cols-6 gap-2"
            aria-label="See my photography on Instagram"
          >
            {PHOTOS.map((p) => (
              <span key={p.n} className="contact-frame relative aspect-square overflow-hidden border-2 border-ivory">
                <Image src={`/vision/v${p.n}.jpg`} alt={p.alt} fill sizes="120px" className="object-cover" />
              </span>
            ))}
          </a>
          <p>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className={LINKCLS}>
              More of my photographs
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </p>
        </Section>

        <section className="mt-24 border-t-2 border-border pt-10">
          <p className="text-xl sm:text-2xl leading-relaxed text-ivory">
            To discuss a role, a project or a collaboration,{' '}
            <a href={`mailto:${SOCIAL_LINKS.email}`} className="inline-block bg-[#ffd23f] px-2 font-semibold text-[#111111] hover:underline">
              email me.
            </a>
          </p>
          <p className="mt-4 text-muted">
            Dates, roles and results are on my <Link href="/resume" className={LINKCLS}>CV</Link>.
          </p>
        </section>
      </div>
    </div>
  )
}
