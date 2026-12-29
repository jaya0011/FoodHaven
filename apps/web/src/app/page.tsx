import { Categories } from "@/components/Categories";
import { Dishes } from "@/components/Dishes";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { HowItWorks } from "@/components/HowItWorks";
import { Offers } from "@/components/Offers";
import { Overlays } from "@/components/Overlays";
import { PizzaBuild } from "@/components/PizzaBuild";
import { Restaurants } from "@/components/Restaurants";
import { Ticker } from "@/components/Ticker";

export default function Home() {
  return (
    <>
      <Header />
      <main className="overflow-x-clip">
        <Hero />
        <Ticker />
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
