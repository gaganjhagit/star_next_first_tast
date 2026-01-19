"use client";
import { useState } from "react";
import BackgroundCanvas from "./BackgroundCanvas";
import Nav from "./Nav/Nav";
import Green from "./Green-rock/Green";
import Blue from "./Blue-rock/Blue";
import Purple from "./Purple-rock/Purple";
import Yellow from "./Yellow-rock/Yellow";


export default function Home() {
  const [index, setIndex] = useState(0);
  const totalScreens = 4;

  const next = () => setIndex((prev) => (prev + 1) % totalScreens);
  const prev = () => setIndex((prev) => (prev - 1 + totalScreens) % totalScreens);

  return (
    <main className="relative min-h-screen">

      <Nav onNext={next} onPrev={prev} activeIndex={index} />
      
      <BackgroundCanvas activeIndex={index} />

      {index === 0 && <Blue />}
      {index === 1 && <Green />}
      {index === 2 && <Purple />}
      {index === 3 && <Yellow />}
    </main>
  );
}