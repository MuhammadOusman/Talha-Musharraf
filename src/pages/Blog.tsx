import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import { SEO } from "@/components/SEO";
import { useEffect, useState } from "react";

interface Post { id: string; title: string; url: string; thumbnail?: string }

const Blog = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("https://www.reddit.com/r/RealEstate/.json?raw_json=1");
        const json = await res.json();
        const mapped: Post[] = (json.data.children || []).map((c: any) => ({
          id: c.data.id,
          title: c.data.title,
          url: `https://reddit.com${c.data.permalink}`,
          thumbnail: typeof c.data.thumbnail === "string" && c.data.thumbnail.startsWith("http") ? c.data.thumbnail : undefined,
        }));
        setPosts(mapped.slice(0, 12));
      } catch (e) {
        console.warn("Reddit fetch failed", e);
      }
    };
    load();
  }, []);

  return (
    <div>
      <SEO title="Insights & Updates | Talha Musharraf" description="Latest real estate posts from Reddit." canonical="/blog" />
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="font-playfair text-3xl">Blog</h1>
        <section className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <article key={p.id} className="rounded-xl border border-border bg-card p-4 shadow-elevated">
              {p.thumbnail && (
                <img src={p.thumbnail} alt={`Reddit: ${p.title}`} className="mb-3 h-36 w-full rounded-md object-cover" loading="lazy" />
              )}
              <a href={p.url} target="_blank" rel="noreferrer" className="story-link">
                {p.title}
              </a>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
