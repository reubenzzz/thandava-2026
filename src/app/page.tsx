"use client";

import { useState } from "react";
import Loader from "@/components/ui/Loader";
import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
import AboutCollege from "@/components/sections/AboutCollege";
import AboutFest from "@/components/sections/AboutFest";
import Countdown from "@/components/sections/Countdown";
import Events from "@/components/sections/Events";
import RisingPerson from "@/components/sections/RisingPerson";
import SecretGuest from "@/components/sections/SecretGuest";
import Proshow from "@/components/sections/Proshow";
import Location from "@/components/sections/Location";
import Footer from "@/components/sections/Footer";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <main className="min-h-screen bg-brand-black text-white selection:bg-brand-red selection:text-white">
      {loading && <Loader onComplete={() => setLoading(false)} />}

      {!loading && (
        <>
          <Navbar />
          <Hero />
          <AboutCollege />
          <AboutFest />
          <Countdown />
          <Events />
          <RisingPerson />
          <SecretGuest />
          <Proshow />
          <Location />
          <Footer />
        </>
      )}
    </main>
  );
}
