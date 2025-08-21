import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import { SEO } from "@/components/SEO";
import ImageCollage from "@/components/site/ImageCollage";
import { Badge } from "@/components/ui/badge";
import hero from "@/assets/hero-luxury.jpg";
import p1 from "@/assets/property-1.jpg";
import p2 from "@/assets/property-2.jpg";
import p3 from "@/assets/property-3.jpg";

const longParagraph = `Dubai's luxury real estate market continues to redefine global benchmarks for elegance, investment resilience, and lifestyle. From exclusive penthouses that float above the marina skyline to beachfront villas along the Palm, every asset tells a story of craftsmanship and vision. Working closely with clients, I tailor acquisition strategies that balance yield, location, and lifestyle preferences—ensuring each purchase aligns with long-term objectives.`;

const sections = Array.from({ length: 20 }).map((_, i) => ({
  title: `Advisory Insight ${i + 1}`,
  text: longParagraph,
}));

const About = () => (
  <div>
    <SEO title="About Talha Musharraf" description="Luxury real estate professional serving Dubai's prime locations." canonical="/about" />
    <Navbar />
    <main className="mx-auto max-w-6xl px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-playfair text-3xl">About</h1>
        <Badge variant="secondary" className="gold-ring">5 min read</Badge>
      </div>

      <ImageCollage />

      <article className="prose prose-invert mt-8 max-w-none animate-fade-in">
        {sections.map((s, idx) => (
          <section key={idx} className="not-prose">
            <h2 className="mt-10 font-playfair text-2xl">{s.title}</h2>
            <p className="mt-3 text-muted-foreground">{s.text}</p>
            {idx % 3 === 2 && (
              <div className="my-6 grid grid-cols-3 gap-3">
                <img src={p1} alt="Dubai Marina property collage" className="h-28 w-full rounded-md object-cover" loading="lazy" />
                <img src={p2} alt="Palm Jumeirah villa collage" className="h-28 w-full rounded-md object-cover" loading="lazy" />
                <img src={p3} alt="Downtown apartment collage" className="h-28 w-full rounded-md object-cover" loading="lazy" />
              </div>
            )}
            {idx % 5 === 4 && (
              <div className="my-6 overflow-hidden rounded-xl border border-border">
                <img src={hero} alt="Luxury skyline of Dubai" className="h-64 w-full object-cover" loading="lazy" />
              </div>
            )}
          </section>
        ))}
      </article>

      <div className="mt-8">
        <a className="story-link" href="/properties">Explore properties →</a>
      </div>
    </main>
    <Footer />
  </div>
);

export default About;
