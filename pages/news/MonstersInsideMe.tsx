import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ExternalLink, Play } from 'lucide-react';
import SEO from '../../components/SEO';
import { PHYSICIAN_ID, SITE_URL } from '../../components/schema';
import { Container, PageHeader } from '../../components/ui';

const NEWS_PATH = '/news/monsters-inside-me';
const YOUTUBE_URL = 'https://www.youtube.com/shorts/1o1nEkCjAGQ';
const INSTAGRAM_URL = 'https://www.instagram.com/reel/DgJXw__No8c/';
const TVMAZE_URL = 'https://www.tvmaze.com/episodes/3860829/monsters-inside-me-9x03-bears-brains-and-an-eye-invader';
const ABC7_URL = 'https://abc7.com/post/new-york-woman-relieved-after-brain-tumor-turns-out-to-be-parasite/5315467/';
const TODAY_URL = 'https://www.today.com/health/woman-s-brain-tumor-turns-out-be-parasite-growing-her-t155046';

const SEO_TITLE = "Monsters Inside Me: A Tumor That Was a Tapeworm | Dr.\u00A0Jonathan\u00A0J.\u00A0Rasouli";
const DESCRIPTION =
  "Discovery\u2019s Monsters Inside Me revisits a 2019 Mount Sinai case from Dr.\u00A0Jonathan\u00A0J.\u00A0Rasouli\u2019s residency, when imaging that looked like a brain tumor was a tapeworm.";

const SOURCES = [
  { label: 'YouTube Short', detail: 'Discovery clip', url: YOUTUBE_URL },
  { label: 'Discovery on Instagram', detail: 'Promo reel', url: INSTAGRAM_URL },
  { label: 'TVmaze', detail: 'Episode listing', url: TVMAZE_URL },
  { label: 'ABC7', detail: 'May 25, 2019', url: ABC7_URL },
  { label: 'TODAY', detail: 'May 29, 2019', url: TODAY_URL },
];

const ShortVideo: React.FC = () => (
  <a
    href={YOUTUBE_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="relative mx-auto block aspect-[9/16] w-full max-w-[280px] overflow-hidden rounded-xl bg-navy-800 shadow-[0_16px_40px_-20px_rgba(15,42,74,0.45)] group"
    aria-label="Watch the Discovery clip on YouTube (opens in a new tab)"
  >
    <img
      src="/images/news/monsters-inside-me-short.webp"
      srcSet="/images/news/monsters-inside-me-short.webp 1x, /images/news/monsters-inside-me-short@2x.webp 2x"
      alt={"Dr.\u00A0Jonathan\u00A0J.\u00A0Rasouli in Discovery\u2019s Monsters Inside Me clip"}
      loading="lazy"
      decoding="async"
      width={540}
      height={960}
      className="h-full w-full object-cover"
    />
    <span className="absolute inset-0 flex items-center justify-center bg-navy-900/25 transition-colors group-hover:bg-navy-900/40">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-navy-800 shadow-lg">
        <Play size={22} fill="currentColor" className="ml-1" />
      </span>
    </span>
  </a>
);

const MonstersInsideMeNews: React.FC = () => {
  const articleUrl = `${SITE_URL}${NEWS_PATH}`;
  const schema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: 'A suspected brain tumor that was a tapeworm',
    datePublished: '2026-11-25',
    dateModified: '2026-12-24',
    url: articleUrl,
    mainEntityOfPage: articleUrl,
    image: `${SITE_URL}/images/news/monsters-inside-me-short.jpg`,
    author: { '@id': PHYSICIAN_ID },
    about: { '@id': PHYSICIAN_ID },
    publisher: {
      '@type': 'Organization',
      name: 'Jonathan J. Rasouli, MD',
      url: SITE_URL,
    },
    citation: SOURCES.map((source) => source.url),
  });

  return (
    <div className="bg-white">
      <SEO
        title={SEO_TITLE}
        description={DESCRIPTION}
        canonicalPath={NEWS_PATH}
        schema={schema}
        ogType="article"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'News', item: '/news' },
          { name: 'Monsters Inside Me', item: NEWS_PATH },
        ]}
      />
      <PageHeader
        eyebrow="News"
        title="A suspected brain tumor that was a tapeworm"
        lead={
          <>
            Discovery Channel&rsquo;s <em>Monsters Inside Me</em>, Season 9, Episode 3, &ldquo;Bears, Brains and an Eye Invader.&rdquo; Aired{' '}
            <time dateTime="2026-11-25">November 25, 2026</time>.
          </>
        }
      />

      <Container className="py-12 md:py-16">
        <article className="mx-auto max-w-3xl">
          <p className="flex items-center gap-1.5 text-sm text-slate-500">
            <span className="font-semibold text-teal-700">Discovery Channel</span>
            <span aria-hidden="true">·</span>
            <Calendar size={15} aria-hidden="true" />
            <time dateTime="2026-11-25">November 25, 2026</time>
          </p>

          <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-700">
            <p>
              Dr.&nbsp;Jonathan&nbsp;J.&nbsp;Rasouli appears on the episode, which revisits a 2019 case from his neurosurgery residency at The Mount Sinai Hospital. What first looked like a brain tumor on imaging turned out to be a tapeworm parasite.
            </p>
            <p>
              Today, Dr.&nbsp;Rasouli is a Board-Certified Spinal Neurosurgeon. His practice is dedicated exclusively to spine surgery. He is a Complex &amp; Minimally Invasive Spinal Neurosurgeon at NeuroSpine Plus, serving New Jersey and Staten Island, and is Cleveland Clinic&ndash;trained.
            </p>
          </div>

          <figure className="mt-10">
            <ShortVideo />
            <figcaption className="mt-3 text-center text-sm text-slate-500">
              Watch the Discovery clip on{' '}
              <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-700 underline underline-offset-2 hover:text-navy-800">
                YouTube
              </a>
              .
            </figcaption>
          </figure>

          <section aria-labelledby="sources-heading" className="mt-12 border-t border-slate-200 pt-8">
            <h2 id="sources-heading" className="text-2xl font-semibold text-navy-800">Sources</h2>
            <ul className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
              {SOURCES.map((source) => (
                <li key={source.url} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <div>
                    <p className="font-semibold text-navy-800">{source.label}</p>
                    <p className="text-sm text-slate-500">{source.detail}</p>
                  </div>
                  <a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-teal-700 hover:text-navy-800">
                    Open <ExternalLink size={16} />
                    <span className="sr-only"> {source.label} (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <p className="mt-8">
            <Link to="/news" className="font-semibold text-teal-700 hover:text-navy-800">Back to News</Link>
            <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
            <Link to="/media#monsters-inside-me" className="font-semibold text-teal-700 hover:text-navy-800">Media coverage</Link>
          </p>
        </article>
      </Container>
    </div>
  );
};

export default MonstersInsideMeNews;
