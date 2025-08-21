import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const ScheduleCall = () => {
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const phone = String(formData.get("phone") || "");
    const preferred_time = String(formData.get("preferred_time") || "");
    const message = String(formData.get("message") || "");
    const source_page = window.location.pathname;

    if (!name || !email) {
      toast.error("Name and email are required");
      return;
    }

    setLoading(true);
    const { error } = await (supabase as any)
      .from("call_requests")
      .insert({
        name,
        email,
        phone,
        preferred_time,
        message,
        source_page,
      });
    setLoading(false);

    if (error) {
      console.error(error);
      toast.error("Failed to schedule. Please try again.");
    } else {
      toast.success("Request received! We'll contact you shortly.");
      form.reset();
    }
  };

  return (
    <div>
      <SEO title="Schedule a Call | Talha Musharraf" description="Book a call to discuss Dubai luxury real estate." canonical="/schedule" />
      <Navbar />
      <main className="mx-auto max-w-2xl px-6 py-10">
        <h1 className="font-playfair text-3xl">Schedule a Call</h1>
        <p className="mt-2 text-muted-foreground">Share your details and a convenient time. We'll get back to you quickly.</p>
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <input name="name" required placeholder="Full name" className="w-full rounded-md border border-border bg-background px-3 py-2" />
          <input name="email" required type="email" placeholder="Email" className="w-full rounded-md border border-border bg-background px-3 py-2" />
          <input name="phone" placeholder="Phone (optional)" className="w-full rounded-md border border-border bg-background px-3 py-2" />
          <input name="preferred_time" placeholder="Preferred time (e.g., Tue 3PM GST)" className="w-full rounded-md border border-border bg-background px-3 py-2" />
          <textarea name="message" placeholder="Anything specific you'd like to discuss?" className="h-28 w-full rounded-md border border-border bg-background px-3 py-2" />
          <Button variant="hero" type="submit" disabled={loading}>{loading ? "Submitting..." : "Schedule Call"}</Button>
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default ScheduleCall;
