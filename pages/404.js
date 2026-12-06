import Head from "next/head";
import Link from "next/link";
import SiteLayout from "@/src/components/SiteLayout";

export default function NotFound() {
  return (
    <SiteLayout>
      <Head>
        <title>Page Not Found — Brick Enterprises LLC</title>
      </Head>
      <section className="section not-found">
        <div className="container">
          <p className="eyebrow">404</p>
          <h1 className="page-title">Page not found.</h1>
          <p className="lead">The page you&rsquo;re looking for doesn&rsquo;t exist or has been moved.</p>
          <Link className="btn" href="/">
            Back to home
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
