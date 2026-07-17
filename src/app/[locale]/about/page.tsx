import type { Metadata } from 'next'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://riseoftheroninwiki.wiki'

export const metadata: Metadata = {
  title: 'About Rise of the Ronin Wiki - Rise of the Ronin Wiki',
  description: 'This independent fan resource organizes source-aware guides for Rise of the Ronin, including combat, weapons, story choices, maps, platforms, and character sharing notes.',
  alternates: { canonical: siteUrl },
}

export default function Page() {
  return (
    <main className="min-h-screen bg-background px-4 py-24 text-foreground">
      <section className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-4xl font-bold">About Rise of the Ronin Wiki</h1>
        <p className="mb-5 text-muted-foreground">This independent fan resource organizes source-aware guides for Rise of the Ronin, including combat, weapons, story choices, maps, platforms, and character sharing notes.</p>
        <p className="text-muted-foreground">Rise of the Ronin Wiki is not affiliated with Sony Interactive Entertainment, KOEI TECMO, Team NINJA, Valve, or PlayStation. For official support, purchases, platform availability, and account questions, use the official provider pages.</p>
      </section>
    </main>
  )
}
