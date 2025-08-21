import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import { SEO } from "@/components/SEO";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const Reviews = () => {
  const [items, setItems] = useState<{ name: string; text: string; rating: number }[]>([]);

  useEffect(() => {
    const load = async () => {
      const { data, error } = await (supabase as any)
        .from("reviews")
        .select("name, text, rating, created_at")
        .order("created_at", { ascending: false });
      if (!error && data) setItems(data);
    };
    load();
  }, []);

  return (
    <div>
      <SEO title="Client Reviews | Talha Musharraf" description="Read verified client reviews and experiences working with Talha." canonical="/reviews" />
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="font-playfair text-3xl">Reviews</h1>
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((r, i) => (
            <li key={i} className="rounded-xl border border-border bg-card p-5 shadow-elevated">
              <p className="text-muted-foreground">“{r.text}”</p>
              <div className="mt-3 text-sm text-primary">— {r.name} • {r.rating}/5</div>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <a href="/review" className="story-link">Leave your review →</a>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Reviews;
