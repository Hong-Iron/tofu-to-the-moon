// 화면 어디를 눌러도 두부 조각과 별이 튀어 오르는 효과.
type Part = {
  x: number; y: number; vx: number; vy: number;
  rot: number; vr: number; life: number; max: number;
  size: number; kind: "tofu" | "star"; color: string;
};

const COLORS = ["#ffe14d", "#ff3d7f", "#2e5bff", "#fff8e7"];
let burstImpl: ((x: number, y: number, n?: number, power?: number) => void) | null = null;

export function burst(x: number, y: number, n = 16, power = 1) {
  burstImpl?.(x, y, n, power);
}

export function mountSparks(): () => void {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.createElement("canvas");
  canvas.className = "ml-sparks";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d")!;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let parts: Part[] = [];
  let raf = 0;
  let last = 0;

  const resize = () => {
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  addEventListener("resize", resize);

  const star = (s: number) => {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? s * 0.45 : s;
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
  };

  const tick = (now: number) => {
    const dt = Math.min((now - (last || now)) / 1000, 0.033);
    last = now;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter((p) => p.life < p.max);
    for (const p of parts) {
      p.life += dt;
      p.vy += 1500 * dt;
      p.vx *= 0.99;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;
      const a = 1 - Math.pow(p.life / p.max, 3);
      ctx.save();
      ctx.globalAlpha = Math.max(a, 0);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      if (p.kind === "tofu") {
        ctx.fillStyle = "#fff8e7";
        ctx.strokeStyle = "#0b0820";
        ctx.lineWidth = 2;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.strokeRect(-p.size / 2, -p.size / 2, p.size, p.size);
      } else {
        ctx.fillStyle = p.color;
        star(p.size);
        ctx.fill();
      }
      ctx.restore();
    }
    if (parts.length) raf = requestAnimationFrame(tick);
    else {
      raf = 0;
      last = 0;
    }
  };

  burstImpl = (x, y, n = 16, power = 1) => {
    const count = reduce ? Math.ceil(n / 4) : n;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = (200 + Math.random() * 520) * power;
      parts.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 380 * power,
        rot: Math.random() * 6,
        vr: (Math.random() - 0.5) * 14,
        life: 0,
        max: 0.8 + Math.random() * 0.7,
        size: 6 + Math.random() * 10,
        kind: Math.random() < 0.4 ? "tofu" : "star",
        color: COLORS[(Math.random() * COLORS.length) | 0],
      });
    }
    if (parts.length > 400) parts = parts.slice(-400);
    if (!raf) raf = requestAnimationFrame(tick);
  };

  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    const t = e.target as HTMLElement | null;
    if (t?.closest("input, textarea, select")) return;
    burst(e.clientX, e.clientY, 14, 0.8);
  };
  document.addEventListener("pointerdown", onDown);

  return () => {
    document.removeEventListener("pointerdown", onDown);
    removeEventListener("resize", resize);
    cancelAnimationFrame(raf);
    canvas.remove();
    burstImpl = null;
  };
}
