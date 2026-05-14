import { FeaturedProducts } from "@/components/featured-products";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ParallaxHero } from "@/components/parallax-hero";
import { Story } from "@/components/story";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <ParallaxHero />
        <FeaturedProducts />
        <Story />
      </main>
      <Footer />
    </>
  );
}
