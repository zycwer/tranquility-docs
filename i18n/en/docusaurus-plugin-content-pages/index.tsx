import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from '@site/src/pages/index.module.css';

const features = [
  {
    title: 'Personal homepage',
    description:
      'Focus on personal presentation, with a homepage-only mode that aggregates an external blog RSS feed.',
  },
  {
    title: 'Multi-domain subpages',
    description:
      'Replace categories with subpages and tags to organize writing across multiple disciplines.',
  },
  {
    title: 'Dark mode',
    description:
      'Light, dark, scheduled or system-following; switches at runtime with CSS variables, no rebuild.',
  },
  {
    title: 'SEO ready',
    description:
      'Open Graph, JSON-LD structured data, sitemap.xml and robots.txt are generated out of the box.',
  },
  {
    title: 'Accessible',
    description:
      'Respects prefers-reduced-motion and degrades animations globally for users who prefer less motion.',
  },
  {
    title: 'Installable PWA',
    description:
      'Generates manifest.json and a Service Worker for add-to-home-screen and offline access.',
  },
];

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">
          A Hexo theme for personal homepages and multi-disciplinary bloggers
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/en/docs/intro">
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}

function Feature({title, description}: {title: string; description: string}) {
  return (
    <div className="col col--4 margin-vert--md">
      <div className="card">
        <div className="card__header">
          <Heading as="h3">{title}</Heading>
        </div>
        <div className="card__body">
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Home"
      description="Tranquility documentation — a Hexo theme for personal homepages and multi-disciplinary bloggers">
      <HomepageHeader />
      <main className="container margin-vert--xl">
        <section className="row">
          {features.map((f) => (
            <Feature key={f.title} title={f.title} description={f.description} />
          ))}
        </section>
      </main>
    </Layout>
  );
}
