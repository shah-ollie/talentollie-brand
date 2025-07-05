'use client';

import React, { useEffect } from 'react';
import { useTheme } from '@/context/ThemeContext';
import Footer7 from "@/components/footers/Footer7";
import Header7 from "@/components/headers/Header7";
import Home7 from "@/components/homes/home-7";
import Hero1 from "@/components/homes/home-7/heros/Hero1";
import { gradientMultipage, gradientMultipageDark } from "@/data/menu";
import Image from "next/image";
import { headerChangeOnScroll } from "@/utlis/changeHeaderOnScroll";

export default function GradientMultiPage() {
  const { theme, isLoading } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    // Re-initialize header classes when theme changes
    const mainNav = document.querySelector(".main-nav");
    if (mainNav) {
      // Remove all existing classes
      mainNav.classList.remove("js-transparent", "js-no-transparent-white", "small-height", "bg-dark-1", "light-content");
      
      // Add appropriate classes based on theme
      if (mainNav.classList.contains("transparent")) {
        mainNav.classList.add("js-transparent");
      } else if (!isDark) {
        mainNav.classList.add("js-no-transparent-white");
      }
      
      // Trigger header check
      headerChangeOnScroll();
    }
  }, [theme, isDark]);

  if (isLoading) {
    return null; // Prevent flash of wrong theme
  }

  return (
    <div className="theme-gradient">
      <div className={isDark ? "dark-mode" : ""}>
        <div className={`page ${isDark ? "bg-dark-1" : ""}`} id="top">
          <nav className={`main-nav ${isDark ? "dark dark-mode" : ""} transparent stick-fixed wow-menubar wch-unset`}>
            <Header7 links={isDark ? gradientMultipageDark : gradientMultipage} />
          </nav>
          <main id="main">
            <section
              className={`home-section ${isDark ? "bg-dark-1 light-content" : "bg-gradient-gray-light-1 bg-scroll"} scrollSpysection`}
              id="home"
            >
              <Hero1 />
            </section>

            <Home7 dark={isDark} onePage={false} />
          </main>
          <footer className={`page-section footer ${isDark ? "bg-dark-2" : "bg-dark-1"} light-content overflow-hidden pb-30`}>
            <div className={`bg-shape-4 ${isDark ? "opacity-003" : ""}`}>
              <Image
                width="1443"
                height="644"
                src={isDark ? "/assets/images/demo-gradient/bg-shape-1-white.svg" : "/assets/images/demo-gradient/bg-shape-1.svg"}
                alt=""
              />
            </div>
            <Footer7 />
          </footer>
        </div>
      </div>
    </div>
  );
}