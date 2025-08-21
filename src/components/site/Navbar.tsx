import { Button } from "@/components/ui/button";

export const Navbar = () => (
  <header className="sticky top-0 z-30 border-b border-border/60 bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/50">
    <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
      <a href="/" className="font-playfair text-xl">Talha Musharraf</a>
      <nav className="hidden gap-6 md:flex text-sm text-muted-foreground">
        <a className="story-link" href="/properties">Properties</a>
        <a className="story-link" href="/reviews">Reviews</a>
        <a className="story-link" href="/blog">Blog</a>
        <a className="story-link" href="/about">About</a>
        <a className="story-link" href="/contact">Contact</a>
      </nav>
      <a href="/schedule" className="hidden md:block"><Button variant="hero" size="sm">Schedule a Call</Button></a>
    </div>
  </header>
);

export default Navbar;
