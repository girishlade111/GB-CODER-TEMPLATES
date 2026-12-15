import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function Home(): React.ReactElement {
  return (
    <Layout title="Docusaurus Docs" description="Documentation starter with sidebar and MDX">
      <main className="hero-shell">
        <div className="container">
          <h1>Docusaurus Documentation</h1>
          <p>
            Organize versioned guides, sidebar navigation, interactive MDX pages, and release blog
            articles from one TypeScript workspace.
          </p>
          <div className="hero-actions">
            <Link className="button button--primary button--lg" to="/docs/intro">
              Read the Docs
            </Link>
            <Link className="button button--secondary button--lg" to="/blog">
              Visit Blog
            </Link>
          </div>
        </div>
      </main>
    </Layout>
  );
}
