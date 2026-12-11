import { useEffect, useRef, useState } from "react";
import { gravityLines, ticker } from "./copy";
import { createGravity } from "./gravity";
import { burst } from "./sparks";
import Rocket from "./Rocket";

// 상단 관제탑 바. 간장 연료 게이지(스크롤), 중력 끄기 버튼, 그리고 이 페이지의 절정인
// 발사 카운트다운과 로켓 비행이 모두 이 고정 레이어에서 일어나요.
export function toast(msg: string) {
  window.dispatchEvent(new CustomEvent("ml:toast", { detail: msg }));
}

const clamp = (v: number, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const easeIn = (t: number) => t * t * t;

export default function Chrome({ getRoot }: { getRoot: () => HTMLElement | null }) {
  const [gravityOff, setGravityOff] = useState(false);
  const [msg, setMsg] = useState<{ text: string; id: number } | null>(null);
  const gravity = useRef<ReturnType<typeof createGravity> | null>(null);
  const gauge = useRef<HTMLDivElement>(null);
  const gaugeNum = useRef<HTMLSpanElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const digit = useRef<HTMLSpanElement>(null);
  const panelLine = useRef<HTMLParagraphElement>(null);
  const rocket = useRef<HTMLDivElement>(null);
  const smoke = useRef<SVGPathElement>(null);
  const flame = useRef<SVGPathElement>(null);
  const trail = useRef<SVGSVGElement>(null);

  useEffect(() => {
    gravity.current = createGravity(getRoot);
    const onToast = (e: Event) => setMsg({ text: (e as CustomEvent<string>).detail, id: Date.now() });
    addEventListener("ml:toast", onToast);
    return () => {
      gravity.current?.destroy();
      removeEventListener("ml:toast", onToast);
    };
  }, [getRoot]);

  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(null), 3600);
    return () => clearTimeout(t);
  }, [msg]);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let lastStage = "";
    let lastQ = -1;
    let lastY = -1;

    const pathAt = (t: number, vw: number, vh: number, rh: number) => {
      const x = vw * 0.74 + Math.sin(t * Math.PI * 1.4) * vw * 0.14;
      const y = vh - rh * 0.15 - easeIn(t) * (vh + rh * 1.4);
      return [x, y] as const;
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const sec = document.getElementById("launch");
      const root = getRoot();
      const vh = innerHeight;
      const vw = document.documentElement.clientWidth;
      const y = scrollY;
      const max = document.documentElement.scrollHeight - vh;

      if (y !== lastY) {
        lastY = y;
        const fuel = clamp(max > 0 ? y / max : 0);
        if (gauge.current) gauge.current.style.transform = `scaleX(${fuel.toFixed(4)})`;
        if (gaugeNum.current) gaugeNum.current.textContent = `${Math.round(fuel * 100)}%`;
      }
      if (!sec || !rocket.current) return;

      const r = sec.getBoundingClientRect();
      const q = clamp((vh - r.top) / (r.height + vh));
      const rh = rocket.current.offsetHeight || 200;
      const rw = rocket.current.offsetWidth || 120;
      const countdown = q > 0.22 && q < 0.46;
      const flying = q >= 0.46 && q < 0.86;

      // 카운트다운 패널
      let stage = "idle";
      if (countdown) stage = q < 0.3 ? "3" : q < 0.38 ? "2" : "1";
      else if (flying) stage = "go";
      else if (q >= 0.86 && q < 0.97) stage = "done";
      if (stage !== lastStage) {
        lastStage = stage;
        const p = panel.current;
        if (p) {
          p.dataset.stage = stage;
          p.classList.toggle("is-open", stage !== "idle");
        }
        if (digit.current) {
          digit.current.textContent =
            stage === "go" ? "발사!" : stage === "done" ? "성공?" : stage === "idle" ? "" : stage;
        }
        if (panelLine.current) {
          panelLine.current.textContent =
            stage === "3" ? "안전벨트 대신 젓가락을 꽉 잡아 주세요."
            : stage === "2" ? "구구 대표가 조종석에 앉았어요. 아마도요."
            : stage === "1" ? "간장 점화. 냄새가 나기 시작해요."
            : stage === "go" ? "연두부 1호, 지구를 떠나는 중이에요."
            : stage === "done" ? "발사 성공이에요. 거의 확실해요. 조금 확실해요."
            : "";
        }
        if (stage === "go" && !reduce) {
          const [bx, by] = pathAt(0, vw, vh, rh);
          burst(bx, by + rh * 0.4, 40, 1.4);
        }
      }

      if (q === lastQ && !(countdown || flying)) return;
      lastQ = q;

      // 로켓 위치
      let x = vw * 0.74;
      let ry = vh + rh;
      let tilt = 0;
      let shake = 0;
      if (countdown) {
        const t = clamp((q - 0.22) / 0.24);
        ry = vh + rh * 0.6 - rh * 0.75 * Math.min(t * 3, 1);
        shake = reduce ? 0 : 2 + t * 4;
      } else if (flying) {
        const t = clamp((q - 0.46) / 0.4);
        [x, ry] = pathAt(t, vw, vh, rh);
        tilt = Math.cos(t * Math.PI * 1.4) * 14;
        shake = reduce ? 0 : Math.max(0, 10 * (1 - t * 2.2));
      } else if (q >= 0.86) {
        ry = -rh * 2;
      }
      const jx = shake ? (Math.random() - 0.5) * shake : 0;
      const jy = shake ? (Math.random() - 0.5) * shake : 0;
      rocket.current.style.transform = `translate3d(${(x - rw / 2 + jx).toFixed(1)}px, ${(ry - rh / 2 + jy).toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg)`;
      rocket.current.classList.toggle("is-burning", countdown || flying);
      if (root) root.style.translate = shake > 3 ? `${(jx * 0.8).toFixed(1)}px ${(jy * 0.8).toFixed(1)}px` : "";

      // 간장 연기 꼬리
      if (smoke.current && flame.current && trail.current) {
        trail.current.setAttribute("viewBox", `0 0 ${vw} ${vh}`);
        if (flying || (q >= 0.86 && q < 1)) {
          const end = flying ? clamp((q - 0.46) / 0.4) : 1;
          let d = "";
          const steps = 40;
          for (let i = 0; i <= steps; i++) {
            const [px, py] = pathAt((i / steps) * end, vw, vh, rh);
            d += `${i ? "L" : "M"}${px.toFixed(1)} ${(py + rh * 0.45).toFixed(1)}`;
          }
          smoke.current.setAttribute("d", d);
          flame.current.setAttribute("d", d);
          trail.current.style.opacity = flying ? "1" : String(clamp(1 - (q - 0.86) / 0.11));
        } else {
          trail.current.style.opacity = "0";
        }
      }
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      const root = getRoot();
      if (root) root.style.translate = "";
    };
  }, [getRoot]);

  const toggleGravity = (e: React.MouseEvent) => {
    e.stopPropagation();
    const g = gravity.current;
    if (!g) return;
    if (g.active) {
      g.off();
      setGravityOff(false);
      toast("중력이 돌아왔어요. 다들 제자리로 가세요.");
    } else {
      g.on();
      setGravityOff(true);
      toast(gravityLines[(Math.random() * gravityLines.length) | 0]);
    }
  };

  return (
    <>
      <header className="ml-bar">
        <div className="ml-bar__row">
          <a href="#top" className="ml-mark" aria-label="말랑우주항공 맨 위로">
            <span className="ml-mark__cube" aria-hidden="true" />
            말랑우주항공
          </a>
          <div className="ml-fuel" aria-hidden="true">
            <span className="ml-fuel__label">간장 연료</span>
            <span className="ml-fuel__track">
              <span ref={gauge} className="ml-fuel__fill" />
            </span>
            <span ref={gaugeNum} className="ml-fuel__num">0%</span>
          </div>
          <button
            type="button"
            className={`ml-gbtn ${gravityOff ? "is-off" : ""}`}
            onClick={toggleGravity}
            aria-pressed={gravityOff}
          >
            {gravityOff ? "중력 켜기" : "중력 끄기"}
          </button>
        </div>
        <div className="ml-ticker" aria-label="말랑우주 속보">
          <div className="ml-ticker__track">
            {[0, 1].map((k) => (
              <span key={k} className="ml-ticker__set" aria-hidden={k === 1}>
                {ticker.map((t) => (
                  <span key={t} className="ml-ticker__item">
                    {t}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
        <div ref={panel} className="ml-count" data-stage="idle" aria-live="polite">
          <span ref={digit} className="ml-count__digit" />
          <p ref={panelLine} className="ml-count__line" />
        </div>
      </header>

      <svg ref={trail} className="ml-trail" aria-hidden="true" preserveAspectRatio="none">
        <path ref={smoke} className="ml-trail__smoke" />
        <path ref={flame} className="ml-trail__flame" />
      </svg>
      <div ref={rocket} className="ml-rocket" aria-hidden="true">
        <Rocket />
      </div>

      {msg && (
        <div key={msg.id} className="ml-toast" role="status">
          {msg.text}
        </div>
      )}
    </>
  );
}
