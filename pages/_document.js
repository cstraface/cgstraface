import { Head, Html, Main, NextScript } from "next/document";

const description =
  "Shopify expert and e-commerce consultant based in Meridian, Idaho. Store setup, theme development, automations, and ongoing admin for D2C brands.";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="description" content={description} />
        <meta name="author" content="Brick Enterprises LLC" />
        <meta name="theme-color" content="#ffffff" />
        <link rel="canonical" href="https://cgstraface.com" />
        <link rel="icon" href="/favicon.ico" />
        {/* OPEN GRAPH */}
        <meta property="og:locale" content="en_US" />
        <meta property="og:site_name" content="Brick Enterprises LLC" />
        <meta property="og:type" content="website" />
        <meta property="og:description" content={description} />
        <meta property="og:image" content="https://cgstraface.com/img/logo/logo.png" />
        <meta property="og:url" content="https://cgstraface.com" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
