import Link from 'next/link';

export default function AboutPage() {
  return (
    <main>
      <h1>About Pages Router</h1>
      <p>Client navigation and SSR pages live under <code>pages/</code>.</p>
      <p style={{ marginTop: '1rem' }}>
        <Link href="/">Back Home</Link>
      </p>
    </main>
  );
}
