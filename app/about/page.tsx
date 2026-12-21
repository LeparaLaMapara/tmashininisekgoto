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
    'Thabang Mashinini-Sekgoto, Lead Data Scientist, research scientist and AI engineer: his education, his experience across research, telecommunications and financial services, and the open source work of Ubunye AI Ecosystems.',
  alternates: { canonical: '/about' },
  openGraph: profileOpenGraph('/about'),
}

/**
 * The about page, made professional on 2026-12-21 at Thabang's request: a
 * proper headline (his title, not a wish) and his story in a composed,
 * professional register. Each role shows its title, years and impact,
 * taken from the CV data in lib/data.ts; keep the two in step. No PhD.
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

/** Experience, oldest first. Titles, periods and impact match lib/data.ts (the CV). */
const PLACES: { place: string; role: string; period: string; text: string[]; impact: string }[] = [
  {
    place: 'CSIR',
    role: 'Data Scientist and Software Engineer',
    period: '2017 – 2018',
    text: [
      'Built predictive analytics and decision-support systems for municipalities, covering youth unemployment and service delivery: what drives them, what to monitor and where to intervene.',
    ],
    impact:
      'Django-based decision-support systems serving 17 municipalities, including the City of Cape Town. Recognised for innovation by the Mail & Guardian, the CSIR and the Department of Science and Technology.',
  },
  {
    place: 'University of the Witwatersrand',
    role: 'Data Scientist, Business Intelligence Services',
    period: '2018 – 2020',
    text: [
      'Built analytics and machine learning systems for institutional planning and student success, showing faculties where students needed support, and ran AI and machine learning workshops for staff and students.',
    ],
    impact:
      'A clustering-based recommendation system for the Faculty of Humanities, with more than R2 million a year in government subsidy impact attributed to it.',
  },
  {
    place: 'IBM Research',
    role: 'Machine Learning Research Scientist',
    period: '2020 – 2021',
    text: [
      'Applied machine learning research on petabyte-scale satellite and climate data with colleagues in the USA, Brazil, China and Japan, taking research from idea to publication to production.',
    ],
    impact:
      'Climate-forecasting models deployed into IBM PAIRS Geoscope, a co-authored NeurIPS 2020 workshop paper, and a contribution to the Gauteng COVID-19 risk dashboard used for provincial health planning.',
  },
  {
    place: 'Vodacom',
    role: 'Senior Data Scientist',
    period: '2021 – 2024',
    text: [
      'Led a team of ten data scientists and machine learning engineers building real-time analytics and optimisation for national network infrastructure, using probabilistic methods, constrained optimisation and streaming systems on Kafka and PyFlink.',
    ],
    impact:
      'Smart Generator Optimisation across more than 15,000 sites, contributing approximately R1 billion in annual operational savings. Vodacom Star Award, 2022.',
  },
  {
    place: 'Absa',
    role: 'Lead Data Scientist',
    period: '2024 – present',
    text: [
      'Leads a data science capability across technical direction, delivery standards and team development, and built its engineering foundations from scratch on Databricks and Ubunye Engine: automated testing, code review, CI/CD and shared standards for building and running models.',
    ],
    impact:
      'Telematics processing cut from months to under a day, Ubunye Engine processing more than 100 million events a day for over ten products, and flood forecasting modernised for underwriting.',
  },
]

/** Degrees, newest first, matching lib/data.ts. */
const EDUCATION = [
  { degree: 'MSc in Computer Science (Distinction)', year: '2019' },
  { degree: 'BSc Honours in Computer Science', year: '2017' },
  { degree: 'BSc in Computational and Applied Mathematics and Astronomy', year: '2016' },
]

/** Areas of expertise, drawn from the work above. */
const EXPERTISE = [
  'Machine learning and applied research',
  'Geospatial, satellite and climate data',
  'Real-time streaming systems',
  'Data platforms and MLOps',
  'Mathematical optimisation',
  'Team leadership and capability building',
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
              'Thabang Mashinini-Sekgoto, Lead Data Scientist, research scientist and AI engineer: education, experience and open source work.',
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
              Lead Data Scientist
            </h1>
          </div>
          <p className="mt-10 text-lg sm:text-xl text-ivory/90 leading-relaxed">
            I lead data science at one of South Africa&apos;s largest banks, setting the technical direction,
            delivery standards and team development for the capability. Over nearly a decade I have worked as a
            research scientist, data scientist and AI engineer at IBM Research, Vodacom, Wits and the CSIR,
            leading teams and taking machine learning from research into production at national scale. I am
            from Soshanguve, South Africa, with a foundation in the physical sciences and applied mathematics.
          </p>
        </header>

        <Section id="expertise" label="Areas of expertise">
          <ul className="flex flex-wrap gap-2">
            {EXPERTISE.map((e) => (
              <li key={e} className="border-2 border-border px-3 py-1.5 text-base text-ivory/90">{e}</li>
            ))}
          </ul>
        </Section>

        <Section id="learned" label="Education">
          <dl className="divide-y-2 divide-border border-y-2 border-border">
            {EDUCATION.map((d) => (
              <div key={d.degree} className="py-4 sm:flex sm:items-baseline sm:justify-between sm:gap-6">
                <dt className="font-display text-lg font-bold text-ivory">{d.degree}</dt>
                <dd className="font-mono text-sm text-muted sm:shrink-0 sm:whitespace-nowrap">University of the Witwatersrand · {d.year}</dd>
              </div>
            ))}
          </dl>
          <p>
            My MSc thesis, <em>Learning Level Set Method by Echo State Network for Image Segmentation</em>, asked
            how a computer can learn to understand how a shape moves over time. It brought together differential
            equations, computer vision and the recurrent neural networks of the period (echo state networks, LSTMs and GRUs), before
            transformers, and I implemented every method from first principles in NumPy. That research shaped
            how I work: I think in systems and build from the mathematics up.
          </p>
        </Section>

        <Section id="places" label="Experience">
          <dl className="divide-y-2 divide-border border-y-2 border-border">
            {PLACES.map((p) => (
              <div key={p.place} className="py-6">
                <dt className="mb-3">
                  <span className="block font-display text-xl font-bold text-ivory">{p.place}</span>
                  <span className="block font-mono text-sm text-muted mt-1">{p.role} · {p.period}</span>
                </dt>
                <dd className="space-y-3">
                  {p.text.map((t) => <p key={t.slice(0, 24)}>{t}</p>)}
                  <p><span className="font-semibold text-ivory">Impact:</span> {p.impact}</p>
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

        <Section id="masters" label="My Masters research, in your browser">
          <LevelSetPlay />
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
