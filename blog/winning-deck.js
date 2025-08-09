import Head from 'next/head';
export default function WinningDeck() {
  return (
    <>
      <Head>
        <title>Crafting Your Winning Deck | Next Play Advisors</title>
        <meta name="description" content="Discover how to build pitch decks that win clients, sponsors, and investors." />
      </Head>
      <main className="px-6 py-20 max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Crafting Your Winning Deck</h1>
        <p className="mb-4 text-lg text-gray-700">
          A great deck doesn't just share information—it makes the case for belief. Here's how to craft a deck that closes:
        </p>
        <ul className="list-disc list-inside space-y-3 text-gray-800">
          <li>Lead with the problem you're solving and why it matters.</li>
          <li>Showcase the opportunity clearly with data, market trends, and momentum.</li>
          <li>Use clean design and consistent branding throughout.</li>
          <li>Include your ask and next steps upfront.</li>
        </ul>
        <p className="mt-6 text-lg">Need a custom pitch deck? <a href="/" className="text-orange-600 underline">Let’s build it together.</a></p>
      </main>
    </>
  );
}
