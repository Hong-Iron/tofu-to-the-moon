import { useState } from "react";
import { announce, bookReplies, tickets } from "./copy";
import { toast } from "./Chrome";
import { burst } from "./sparks";

const pick = <T,>(a: readonly T[]) => a[(Math.random() * a.length) | 0];
const make = () => `${pick(announce.subjects)} ${pick(announce.actions)} ${pick(announce.endings)}`;

// 오늘의 공식 발표: 누를 때마다 홍보실이 새 공식 입장을 지어내요.
export function Announcer() {
  const [text, setText] = useState(
    "구구 대표가 중력과의 임금 협상을 결렬시켰다고 발표했어요.",
  );
  const [no, setNo] = useState(4821);
  const [spin, setSpin] = useState(0);

  const next = (e: React.MouseEvent<HTMLButtonElement>) => {
    let t = make();
    while (t === text) t = make();
    setText(t);
    setNo((n) => n + 1 + ((Math.random() * 7) | 0));
    setSpin((s) => s + 1);
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top, 18, 1);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`[말랑우주항공 공식 발표 #${no}] ${text}`);
      toast("복사했어요. 친구에게 보내서 혼란을 퍼뜨려 주세요.");
    } catch {
      toast("복사가 안 됐어요. 비둘기가 클립보드를 물고 갔어요.");
    }
  };

  return (
    <div className="ml-announce" data-g>
      <div className="ml-announce__head">
        <span className="ml-announce__stamp">공식 발표 #{no.toLocaleString("ko-KR")}</span>
        <span className="ml-announce__seal" aria-hidden="true">
          진짜임
        </span>
      </div>
      <p key={spin} className="ml-announce__text" aria-live="polite">
        {text}
      </p>
      <div className="ml-announce__actions">
        <button type="button" className="ml-btn ml-btn--ink" onClick={next}>
          새 발표 받기
        </button>
        <button type="button" className="ml-btn ml-btn--ghost" onClick={copy}>
          복사하기
        </button>
      </div>
    </div>
  );
}

export function Tickets() {
  const book = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 26, 1.2);
    toast(pick(bookReplies));
  };
  return (
    <ul className="ml-tickets">
      {tickets.map((t, i) => (
        <li key={t.cls} className={`ml-ticket ml-ticket--${t.tone}`} style={{ "--i": i } as React.CSSProperties} data-g>
          <div className="ml-ticket__main">
            <p className="ml-ticket__cls">{t.cls}</p>
            <p className="ml-ticket__price">{t.price}</p>
            <p className="ml-ticket__perk">{t.perk}</p>
          </div>
          <div className="ml-ticket__stub">
            <p className="ml-ticket__route">
              지구 <span aria-hidden="true">→</span> 달 뒷면
            </p>
            <button type="button" className="ml-btn ml-btn--ink" onClick={book}>
              이걸로 할게요
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
