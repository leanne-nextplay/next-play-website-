import Head from 'next/head';
export default function SponsorshipMistakes() {
  return (
    <>
      <Head>
        <title>5 Sponsorship Mistakes to Avoid | Next Play Advisors</title>
        <meta name="description" content="Avoid common pitfalls in sponsorship strategy with this practical guide from Next Play Advisors." />
      </Head>
      <main className="px-6 py-20 max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">5 Sponsorship Mistakes to Avoid</h1>
        <p className="mb-4 text-lg text-gray-700">
          Sponsorships are a cornerstone of sustainable growth—but only when executed correctly. Here are five mistakes we see too often and how you can avoid them:
        </p>
        <ol className="list-decimal list-inside space-y-3 text-gray-800">
          <li>Approaching sponsors without clear ROI or audience alignment.</li>
          <li>Sending generic decks with no customization for the brand.</li>
          <li>Overpromising deliverables and underpricing inventory.</li>
          <li>Failing to nurture relationships post-deal.</li>
          <li>Not tracking or reporting value effectively.</li>
        </ol>
        <p className="mt-6 text-lg">Need help crafting a winning pitch? <a href="/" className="text-orange-600 underline">Schedule a free consultation.</a></p>
      </main>
    </>
  );
}
