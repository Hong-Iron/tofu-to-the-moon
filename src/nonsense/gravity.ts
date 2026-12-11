// 시그니처: "중력 끄기". 화면에 보이는 [data-g] 요소가 전부 떨어지고, 누르면 다시 튀어 올라요.
// 엔진이 쓰는 transform 과 부딪히지 않도록 CSS translate / rotate 속성만 써요.
type Body = {
  el: HTMLElement;
  x: number; y: number; vx: number; vy: number;
  r: number; vr: number; w: number; h: number;
  ox: number; oy: number; pos: string;
};

const G = 2600;

export function createGravity(getRoot: () => HTMLElement | null) {
  let bodies: Body[] = [];
  let raf = 0;
  let last = 0;
  let active = false;
  let restoreTimer = 0;

  const place = (b: Body) => {
    const nx = b.ox - scrollX;
    const ny = b.oy - scrollY;
    b.el.style.translate = `${(b.x - nx).toFixed(1)}px ${(b.y - ny).toFixed(1)}px`;
    b.el.style.rotate = `${b.r.toFixed(1)}deg`;
  };

  const tick = (now: number) => {
    const dt = Math.min((now - (last || now)) / 1000, 0.033);
    last = now;
    const vw = document.documentElement.clientWidth;
    const vh = innerHeight;
    for (const b of bodies) {
      b.vy += G * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.r += b.vr * dt;
      // 회전한 상자의 실제 크기로 바닥과 벽에 부딪혀요
      const rad = (b.r * Math.PI) / 180;
      const s = Math.abs(Math.sin(rad));
      const c = Math.abs(Math.cos(rad));
      const hr = b.w * s + b.h * c;
      const wr = b.w * c + b.h * s;
      const floor = vh - b.h / 2 - hr / 2;
      if (b.y >= floor) {
        b.y = floor;
        b.vy = Math.abs(b.vy) < 120 ? 0 : -b.vy * 0.42;
        b.vx *= 0.82;
        b.vr *= 0.6;
        if (b.vy === 0) {
          const step = Math.max(b.w, b.h) / Math.min(b.w, b.h) > 1.6 ? 180 : 90;
          b.r += (Math.round(b.r / step) * step - b.r) * Math.min(dt * 6, 1);
        }
      }
      const minX = wr / 2 - b.w / 2;
      const maxX = vw - wr / 2 - b.w / 2;
      if (maxX < minX) {
        b.x = (minX + maxX) / 2;
        b.vx *= -0.5;
      } else if (b.x < minX) {
        b.x = minX;
        b.vx = Math.abs(b.vx) * 0.6;
      } else if (b.x > maxX) {
        b.x = maxX;
        b.vx = -Math.abs(b.vx) * 0.6;
      }
      place(b);
    }
    if (active) raf = requestAnimationFrame(tick);
  };

  const onDown = (e: PointerEvent) => {
    if (!active) return;
    const hit = (e.target as HTMLElement | null)?.closest<HTMLElement>(".g-free");
    const b = hit && bodies.find((x) => x.el === hit);
    if (!b) return;
    b.vy = -(1300 + Math.random() * 700);
    b.vx = (Math.random() - 0.5) * 1100;
    b.vr = (Math.random() - 0.5) * 900;
  };

  function on() {
    const root = getRoot();
    if (!root || active) return;
    clearTimeout(restoreTimer);
    const vh = innerHeight;
    bodies = [];
    root.querySelectorAll<HTMLElement>("[data-g]").forEach((el) => {
      el.style.transition = "none";
      el.style.translate = "";
      el.style.rotate = "";
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.bottom < 0 || r.top > vh) return;
      const pos = el.style.position;
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      el.classList.add("g-free");
      bodies.push({
        el, pos,
        x: r.left, y: r.top,
        vx: (Math.random() - 0.5) * 420,
        vy: -Math.random() * 520,
        r: 0, vr: (Math.random() - 0.5) * 260,
        w: r.width, h: r.height,
        ox: r.left + scrollX, oy: r.top + scrollY,
      });
    });
    active = true;
    last = 0;
    document.addEventListener("pointerdown", onDown);
    raf = requestAnimationFrame(tick);
  }

  function off() {
    if (!active) return;
    active = false;
    cancelAnimationFrame(raf);
    document.removeEventListener("pointerdown", onDown);
    const ease = "cubic-bezier(.34,1.56,.64,1)";
    for (const b of bodies) {
      const d = 700 + Math.random() * 500;
      b.el.style.transition = `translate ${d}ms ${ease}, rotate ${d}ms ${ease}`;
      b.el.style.translate = "0px 0px";
      b.el.style.rotate = "0deg";
    }
    const done = bodies;
    bodies = [];
    restoreTimer = window.setTimeout(() => {
      for (const b of done) {
        b.el.classList.remove("g-free");
        b.el.style.transition = "";
        b.el.style.translate = "";
        b.el.style.rotate = "";
        b.el.style.position = b.pos;
      }
    }, 1300);
  }

  return {
    on,
    off,
    get active() {
      return active;
    },
    destroy() {
      off();
      clearTimeout(restoreTimer);
    },
  };
}
