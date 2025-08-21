import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import { SEO } from "@/components/SEO";
import PropertyCard, { Property } from "@/components/site/PropertyCard";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import p1 from "@/assets/property-1.jpg";
import p2 from "@/assets/property-2.jpg";
import p3 from "@/assets/property-3.jpg";

const fallback: Property[] = [
  { id: "penthouse-dubai-marina", title: "Marina View Penthouse", price: "$3.2M", location: "Dubai Marina", image: p1, type: "Penthouse" },
  { id: "palm-villa-east", title: "Palm Exclusive Villa", price: "$6.8M", location: "Palm Jumeirah", image: p2, type: "Villa" },
  { id: "downtown-skyline", title: "Downtown Signature Apt.", price: "$1.4M", location: "Downtown Dubai", image: p3, type: "Apartment" },
];

const Properties = () => {
  const [items, setItems] = useState<Property[]>(fallback);

  useEffect(() => {
    const load = async () => {
      const { data, error } = await (supabase as any)
        .from("properties")
        .select("id, slug, title, price, location, type, image_url")
        .order("created_at", { ascending: false });
      if (error || !data || data.length === 0) return;
      const mapped: Property[] = data.map((d: any) => ({
        id: d.slug || d.id,
        title: d.title,
        price: d.price,
        location: d.location || "Dubai",
        image: d.image_url || "/placeholder.svg",
        type: d.type || "Property",
      }));
      setItems(mapped);
    };
    load();
  }, []);

  return (
    <div>
      <SEO title="Dubai Luxury Properties | Talha Musharraf" description="Search luxury properties in Dubai by price, location, and type." canonical="/properties" />
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="font-playfair text-3xl">Property Listings</h1>

        {/* Results */}
        <section className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
};
export default Properties;
