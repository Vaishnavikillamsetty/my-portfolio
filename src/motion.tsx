import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

export const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True while the element is on screen, so animations stop when nobody can see them. */
export function useOnScreen<T extends Element>(margin = "0px") {
  const ref = useRef<T>(null);
  const [onScreen, setOnScreen] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { rootMargin: margin });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [margin]);
  return [ref, onScreen] as const;
}

/** Slides its content in the first time it is scrolled into view. */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>("0px 0px -12% 0px");
  const [shown, setShown] = useState(false);
  if (onScreen && !shown) setShown(true);
  return (
    <div ref={ref} className={`reveal ${shown ? "is-shown" : ""} ${className}`} style={{ "--delay": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

/** Words light up one by one as the paragraph moves up the screen. */
export function ScrollLitText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || prefersStill()) return;
    const words = Array.from(element.children) as HTMLElement[];
    let frame = 0;
    const paint = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const start = window.innerHeight * 0.85;
      const progress = (start - box.top) / (box.height + window.innerHeight * 0.3);
      words.forEach((word, i) => {
        word.style.opacity = String(Math.min(1, Math.max(0.22, (progress * words.length - i) / 4)));
      });
    };
    const onScroll = () => { frame ||= requestAnimationFrame(paint); };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [text]);
  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((word, i) => <span key={i}>{word} </span>)}
    </p>
  );
}
