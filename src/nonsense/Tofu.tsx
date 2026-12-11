import { useEffect, useRef, useState } from "react";
import { burst } from "./sparks";

const POPS = ["말랑!", "출렁!", "아야!", "푸딩 아님!", "간장 주세요", "말랑말랑!"];

// 첫 화면의 거대한 연두부. 천천히 돌고, 마우스를 빠르게 지나가면 출렁이고, 누르면 찌그러져요.
export default function Tofu() {
  const scene = useRef<HTMLButtonElement>(null);
  const jiggle = useRef<HTMLDivElement>(null);
  const cube = useRef<HTMLDivElement>(null);
  const impulse = useRef({ skew: 0, squash: 0 });
  const [pops, setPops] = useState<{ id: number; text: string; x: number }[]>([]);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let raf = 0;
    let last = 0;
    let angle = -32;
    let skew = 0, vSkew = 0, squash = 0, vSquash = 0;
    let lookX = 0, lookY = 0, tLookX = 0, tLookY = 0;
    let px = -1, pt = 0;

    const onMove = (e: PointerEvent) => {
      const el = scene.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      tLookX = Math.max(-1, Math.min(1, (e.clientX - cx) / innerWidth)) * 30;
      tLookY = Math.max(-1, Math.min(1, (e.clientY - cy) / innerHeight)) * -20;
      const now = performance.now();
      if (px >= 0 && now - pt < 80) {
        const near = Math.hypot(e.clientX - cx, e.clientY - cy) < r.width * 0.9;
        if (near) {
          const vx = (e.clientX - px) / Math.max(now - pt, 8);
          vSkew += vx * 6;
        }
      }
      px = e.clientX; pt = now;
    };
    addEventListener("pointermove", onMove);

    const tick = (now: number) => {
      const dt = Math.min((now - (last || now)) / 1000, 0.033);
      last = now;
      if (impulse.current.skew || impulse.current.squash) {
        vSkew += impulse.current.skew;
        vSquash += impulse.current.squash;
        impulse.current = { skew: 0, squash: 0 };
      }
      // 스프링: 두부답게 덜 감쇠해서 오래 출렁여요
      vSkew += (-skew * 180 - vSkew * 7) * dt;
      skew += vSkew * dt;
      vSquash += (-squash * 220 - vSquash * 6) * dt;
      squash += vSquash * dt;
      skew = Math.max(-28, Math.min(28, skew));
      squash = Math.max(-0.45, Math.min(0.45, squash));
      angle += dt * 18;
      lookX += (tLookX - lookX) * 0.06;
      lookY += (tLookY - lookY) * 0.06;
      if (jiggle.current) {
        jiggle.current.style.transform = `skewX(${skew.toFixed(2)}deg) scale(${(1 + squash * 0.6).toFixed(3)}, ${(1 - squash).toFixed(3)})`;
      }
      if (cube.current) {
        cube.current.style.transform = `rotateX(${(-22 + lookY).toFixed(2)}deg) rotateY(${(angle + lookX).toFixed(2)}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
    };
  }, []);

  const poke = (e: React.MouseEvent<HTMLButtonElement>) => {
    impulse.current = { skew: (Math.random() - 0.5) * 260, squash: 5.5 };
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height * 0.4, 22, 1.1);
    const id = Date.now() + Math.random();
    setPops((p) => [...p.slice(-4), { id, text: POPS[(Math.random() * POPS.length) | 0], x: 20 + Math.random() * 60 }]);
    setTimeout(() => setPops((p) => p.filter((x) => x.id !== id)), 1100);
  };

  return (
    <button ref={scene} type="button" className="ml-tofu" onClick={poke} aria-label="두부 찌르기">
      <div className="ml-tofu__shadow" aria-hidden="true" />
      <div ref={jiggle} className="ml-tofu__jiggle" aria-hidden="true">
        <div ref={cube} className="ml-tofu__cube">
          <span className="ml-tofu__f ml-tofu__f--front" />
          <span className="ml-tofu__f ml-tofu__f--back" />
          <span className="ml-tofu__f ml-tofu__f--right" />
          <span className="ml-tofu__f ml-tofu__f--left" />
          <span className="ml-tofu__f ml-tofu__f--top" />
          <span className="ml-tofu__f ml-tofu__f--bottom" />
        </div>
      </div>
      {pops.map((p) => (
        <span key={p.id} className="ml-tofu__pop" style={{ left: `${p.x}%` }} aria-hidden="true">
          {p.text}
        </span>
      ))}
    </button>
  );
}
