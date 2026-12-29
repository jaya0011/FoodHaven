import { Categories } from "@/components/Categories";
import { Dishes } from "@/components/Dishes";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Footer, HowItWorks } from "@/components/HowAndFooter";
import { Offers } from "@/components/Offers";
import { Overlays } from "@/components/Overlays";
import { PizzaBuild } from "@/components/PizzaBuild";
import { Restaurants } from "@/components/Restaurants";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Categories />
        <Dishes />
        <PizzaBuild />
        <Restaurants />
        <Offers />
        <HowItWorks />
      </main>
      <Footer />
      <Overlays />
    </>
  );
}
