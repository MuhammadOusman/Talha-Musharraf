import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const TestimonialsCarousel = () => {
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [items, setItems] = useState<{ name: string; text: string }[]>([]);

  // Autoplay every 5s
  useEffect(() => {
    if (!api) return;
    const id = setInterval(() => api.scrollNext(), 5000);
    return () => clearInterval(id);
  }, [api]);

  useEffect(() => {
    const load = async () => {
      const { data, error } = await (supabase as any)
        .from("reviews")
        .select("name, text, rating, created_at")
        .order("created_at", { ascending: false })
        .limit(12);
      if (!error && data) setItems(data);
    };
    load();
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-6 pb-20">
      <h2 className="mb-6 font-playfair text-3xl">Client Testimonials</h2>
      <Carousel setApi={setApi} opts={{ loop: true }}>
        <CarouselContent>
          {items.map((t, i) => (
            <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/3">
              <motion.blockquote
                className="rounded-xl border border-border bg-card p-6 shadow-elevated"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-muted-foreground">“{t.text}”</p>
                <footer className="mt-4 text-primary">— {t.name}</footer>
              </motion.blockquote>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
};

export default TestimonialsCarousel;
