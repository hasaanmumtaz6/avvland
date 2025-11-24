"use client";
import Head from "next/head";
import { ReactNode } from "react";

type layoutprops = {
  children: ReactNode;
  title: string;
  metadescripton: string;
  keywords: string;
  ogimage: string;
  ogtitle: string;
  ogdescription: string;
};

const Layout = ({
  children,
  title,
  metadescripton,
  keywords,
  ogimage,
  ogtitle,
  ogdescription,
}: layoutprops) => {
  return (
    <main className="layout-container">
      <Head>
        <title>{title}</title>
        <meta name="description" content={metadescripton} />
        <meta name="keywords" content={keywords} />
        <meta property="og:image" content={ogimage} />
        <meta property="og:title" content={ogtitle} />
        <meta property="og:description" content={ogdescription} />
      </Head>
      <header className="header">header</header>
      <section className="main-content">{children}</section>
      <footer className="footer">footer</footer>
    </main>
  );
};

export default Layout;
