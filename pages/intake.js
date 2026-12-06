import Head from "next/head";
import IntakeForm from "@/src/components/IntakeForm";
import SiteLayout from "@/src/components/SiteLayout";

export default function IntakePage() {
  return (
    <SiteLayout>
      <Head>
        <title>Start a Project — Brick Enterprises LLC</title>
        <meta
          name="description"
          content="Tell us about your next project. Fill out a brief and we'll follow up within 1–2 business days."
        />
      </Head>
      <section className="section">
        <div className="container container--narrow">
          <p className="eyebrow">New project</p>
          <h1 className="page-title">Tell us about your idea.</h1>
          <p className="lead">
            Fill out the brief below and we&rsquo;ll use it to scope requirements, estimate
            timeline, and lay the right foundation for your project.
          </p>
          <IntakeForm />
        </div>
      </section>
    </SiteLayout>
  );
}
