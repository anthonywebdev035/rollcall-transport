import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  url?: string;
}

const DEFAULT_TITLE = 'RollCall NZ School Transport Briefing';
const DEFAULT_DESCRIPTION =
  'RollCall helps New Zealand schools improve transport safety, visibility, and operational communication with smarter school transport management tools.';

export function SEO({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  url = 'https://rollcall.example.co.nz/',
}: SEOProps) {
  const eventLd = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: 'RollCall New Zealand School Transport Briefing',
    description,
    eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    organizer: {
      '@type': 'Organization',
      name: 'RollCall',
      url,
    },
    location: {
      '@type': 'VirtualLocation',
      url,
    },
    inLanguage: 'en-NZ',
  };

  return (
    <Helmet>
      <html lang="en-NZ" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content="en_NZ" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      <script type="application/ld+json">{JSON.stringify(eventLd)}</script>
    </Helmet>
  );
}
