import { github, linkedIn } from '@/content/profile'

const url = 'https://www.alexdepasquale.dev/'
const profile = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url,
  mainEntity: {
    '@type': 'Person',
    name: 'Alex De Pasquale',
    jobTitle: 'Full-Stack Developer',
    url,
    sameAs: [github, linkedIn],
    knowsAbout: ['Flutter', 'Swift', 'Python', 'React', 'Model Context Protocol'],
  },
}

export default function ProfileMetadata() {
  return (
    <>
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
      <script type="application/ld+json">{JSON.stringify(profile)}</script>
    </>
  )
}
