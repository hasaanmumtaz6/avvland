// "use client";
import { client } from "@/sanity/lib/client";
import Image from "next/image";

const HeroBanner = async () => {
  const heroBanner = await client.fetch(`
    *[_type == "heroBanner"]{
      heading,
      description,
      ctaSlug,
      "bgImageUrl": bgImage.asset->url,
      "imageUrl": image.asset->url
    }[0]
  `);

  return (
    <section className="hero-banner-container">
      {heroBanner && (
        <div
          className="hero-banner-box"
          style={{
            backgroundImage: `url(${heroBanner.bgImageUrl})`,
          }}
        >
          <div className="banner-heading-bg-box"></div>
          <h1 className="heroBanner_heading font-ofbold">
            {heroBanner.heading}
          </h1>

          <div className="desc-box-home-banner-box">
            <p className="desc-box-home-banner-txt font-ofmedium">{heroBanner.description}</p>
          </div>

          {heroBanner.imageUrl && (
            <Image
              src={heroBanner.imageUrl}
              alt="Hero Image"
              width={300}
              height={300}
              className="herro-overlay-image"
            />
          )}
        </div>
      )}
    </section>
  );
};

export default HeroBanner;
