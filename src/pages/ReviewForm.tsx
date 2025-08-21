import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

const ReviewForm = () => (
  <div>
    <SEO title="Leave a Review | Talha Musharraf" description="Share your experience working with Talha." canonical="/review" />
    <Navbar />
    <main className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="font-playfair text-3xl">Leave a Review</h1>
      <form className="mt-6 space-y-4" onSubmit={async (e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget as HTMLFormElement);
        const payload = {
          name: String(fd.get('name')||''),
          email: String(fd.get('email')||''), // not stored, just for potential future use
          rating: Number(fd.get('rating')||5),
          text: String(fd.get('text')||''),
        };
        const { error } = await (supabase as any).from('reviews').insert({ name: payload.name, text: payload.text, rating: payload.rating });
        if (error) alert('Failed to submit'); else alert('Thanks for your review!');
        (e.currentTarget as HTMLFormElement).reset();
      }}>
        <input name="name" required placeholder="Name" className="w-full rounded-md border border-border bg-background px-3 py-2" />
        <input name="email" required type="email" placeholder="Email" className="w-full rounded-md border border-border bg-background px-3 py-2" />
        <input name="rating" required type="number" max={5} min={1} placeholder="Rating (1-5)" className="w-full rounded-md border border-border bg-background px-3 py-2" />
        <textarea name="text" required placeholder="Your review" className="h-32 w-full rounded-md border border-border bg-background px-3 py-2" />
        <Button variant="hero" type="submit">Submit Review</Button>
      </form>
      <p className="mt-3 text-xs text-muted-foreground">Stored in Supabase for moderation.</p>
    </main>
    <Footer />
  </div>
);

export default ReviewForm;
