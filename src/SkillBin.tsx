import { useEffect, useRef } from "react";
import type { Body } from "matter-js";
import { SKILL_CATEGORIES } from "./data";
import { prefersStill } from "./motion";

const COLORS = ["bg-coral text-ink", "bg-sky text-ink", "bg-mint text-ink", "bg-white text-ink", "bg-lilac text-ink", "bg-cobalt text-white"];

/** Skills drop into the box when it is scrolled to, and can be picked up and thrown. */
export function SkillBin() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current!;
    if (prefersStill()) return;
    let stop = () => {};
    let cancelled = false;

    const start = async () => {
      const { Engine, Bodies, Body, Composite, Constraint } = await import("matter-js");
      if (cancelled) return;
      const chips = Array.from(box.querySelectorAll<HTMLElement>("[data-chip]"));
      const sizes = chips.map((chip) => [chip.offsetWidth, chip.offsetHeight]);
      box.classList.add("is-falling");
      const engine = Engine.create({ enableSleeping: true });
      let walls: Body[] = [];
      const buildWalls = () => {
        Composite.remove(engine.world, walls);
        const { clientWidth: w, clientHeight: h } = box;
        const fixed = { isStatic: true, friction: 0.6 };
        walls = [Bodies.rectangle(w / 2, h + 50, w * 3, 100, fixed), Bodies.rectangle(-50, h / 2 - 1000, 100, h + 4000, fixed), Bodies.rectangle(w + 50, h / 2 - 1000, 100, h + 4000, fixed)];
        Composite.add(engine.world, walls);
      };
      buildWalls();
      const bodies = chips.map((_, i) => {
        const [w, h] = sizes[i];
        const x = w / 2 + Math.random() * Math.max(1, box.clientWidth - w);
        return Bodies.rectangle(x, -60 - i * 46, w, h, { chamfer: { radius: h / 2 - 1 }, restitution: 0.35, friction: 0.4, angle: (Math.random() - 0.5) * 0.9 });
      });
      Composite.add(engine.world, bodies);

      let frame = 0, last = performance.now();
      const tick = (time: number) => {
        Engine.update(engine, Math.min(1000 / 60, time - last || 16));
        last = time;
        bodies.forEach((body, i) => {
          // Anything thrown out of the box comes back from the top
          if (body.position.y > box.clientHeight + 200) Body.setPosition(body, { x: box.clientWidth / 2, y: -80 });
          chips[i].style.transform = `translate(${body.position.x - sizes[i][0] / 2}px, ${body.position.y - sizes[i][1] / 2}px) rotate(${body.angle}rad)`;
        });
        frame = requestAnimationFrame(tick);
      };

      let grip: ReturnType<typeof Constraint.create> | null = null;
      const point = (e: PointerEvent) => { const r = box.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
      const down = (e: PointerEvent) => {
        const i = chips.indexOf((e.target as HTMLElement).closest("[data-chip]") as HTMLElement);
        if (i < 0) return;
        bodies.forEach((body) => { body.isSleeping = false; });
        grip = Constraint.create({ pointA: point(e), bodyB: bodies[i], stiffness: 0.12, damping: 0.1, length: 0 });
        Composite.add(engine.world, grip);
        box.setPointerCapture(e.pointerId);
      };
      const move = (e: PointerEvent) => { if (grip) grip.pointA = point(e); };
      const up = () => { if (grip) Composite.remove(engine.world, grip); grip = null; };
      box.addEventListener("pointerdown", down);
      box.addEventListener("pointermove", move);
      box.addEventListener("pointerup", up);
      box.addEventListener("pointercancel", up);

      let width = box.clientWidth;
      const resized = new ResizeObserver(() => {
        if (box.clientWidth === width) return;
        width = box.clientWidth;
        buildWalls();
        bodies.forEach((body) => { body.isSleeping = false; Body.setPosition(body, { x: Math.min(body.position.x, width - 40), y: body.position.y }); });
      });
      resized.observe(box);
      const screen = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        if (entry.isIntersecting) { last = performance.now(); frame = requestAnimationFrame(tick); }
      });
      screen.observe(box);
      stop = () => {
        cancelAnimationFrame(frame);
        resized.disconnect();
        screen.disconnect();
        box.removeEventListener("pointerdown", down);
        box.removeEventListener("pointermove", move);
        box.removeEventListener("pointerup", up);
        box.removeEventListener("pointercancel", up);
        box.classList.remove("is-falling");
        chips.forEach((chip) => { chip.style.transform = ""; });
        Engine.clear(engine);
      };
    };

    const first = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      first.disconnect();
      void start();
    }, { threshold: 0.35 });
    first.observe(box);
    return () => { cancelled = true; first.disconnect(); stop(); };
  }, []);

  return (
    <div ref={ref} className="skill-bin relative min-h-[38rem] overflow-hidden rounded-3xl bg-ink p-6 sm:min-h-[26rem]">
      {SKILL_CATEGORIES.map((category, i) => (
        <ul key={category.title} aria-label={category.title} className="contents">
          {category.skills.map((skill) => (
            <li key={skill} data-chip className={`${COLORS[i]} chip inline-block select-none whitespace-nowrap rounded-full px-4 py-2 font-display text-sm font-semibold sm:px-5 sm:py-2.5 sm:text-lg`}>
              {skill}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function SkillKey() {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-hidden>
      {SKILL_CATEGORIES.map((category, i) => (
        <li key={category.title} className="flex items-center gap-2 font-medium">
          <span className={`${COLORS[i]} h-3.5 w-3.5 rounded-full ring-1 ring-ink/25`} /> {category.title}
        </li>
      ))}
    </ul>
  );
}
