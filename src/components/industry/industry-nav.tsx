"use client";

import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

const SECTIONS = ["Overview", "News", "Market Data", "Key Players", "External Links"];

export function IndustryNav() {
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if(element) {
        const headerOffset = 100; // height of sticky headers
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
         top: offsetPosition,
         behavior: "smooth"
        });
    }
  }

  return (
    <nav className="sticky top-14 z-40 bg-black border-y border-primary/50 -mx-4 px-4">
      <div className="container mx-auto">
        <ul className="flex items-center justify-center gap-8">
          {SECTIONS.map((section) => {
            const sectionId = section.toLowerCase().replace(" ", "-");
            return (
              <li key={section}>
                <button
                  onClick={() => scrollToSection(sectionId)}
                  className={cn(
                    "py-2 text-sm font-semibold border-b-2 transition-colors",
                    activeSection === sectionId
                      ? "text-primary border-primary"
                      : "text-foreground/70 border-transparent hover:text-primary"
                  )}
                >
                  {section}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
