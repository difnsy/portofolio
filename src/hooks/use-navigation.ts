"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function useNavigation(ids: string[]) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState("home");
  useEffect(() => {
    const targets = ids.map((id) => document.getElementById(id)).filter((el) => el !== null);
    let observer: IntersectionObserver;
    function update() {
      const anchor = Math.round(window.innerHeight * 0.33) + 1;
      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
      const current = targets.filter((el) => el.getBoundingClientRect().top <= anchor).at(-1);
      setSection(
        atEnd && targets.length ? targets[targets.length - 1].id : (current?.id ?? "home"),
      );
    }
    function observeSections() {
      observer?.disconnect();
      // Trigger when the section enters the same band used by update().
      const bottom = Math.round(window.innerHeight * 0.67);
      observer = new IntersectionObserver(update, { rootMargin: `0px 0px -${bottom}px 0px` });
      targets.forEach((el) => observer.observe(el));
      update();
    }
    function onScroll() {
      setScrolled(window.scrollY > 15);
      if (
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 ||
        window.scrollY < 20
      )
        update();
    }
    const endObserver = new IntersectionObserver(update, { threshold: [0, 1] });
    const footer = document.querySelector("footer");
    if (footer) endObserver.observe(footer);
    onScroll();
    observeSections();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", update);
    window.addEventListener("resize", observeSections);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", observeSections);
      window.removeEventListener("scrollend", update);
      observer.disconnect();
      endObserver.disconnect();
    };
  }, [ids, pathname]);
  return {
    scrolled,
    active: pathname.startsWith("/projects/") ? "projects" : pathname === "/" ? section : "",
  };
}
