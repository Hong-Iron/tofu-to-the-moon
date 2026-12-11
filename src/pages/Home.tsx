import { useCallback, useEffect, useRef } from "react";
import Chrome, { toast } from "../nonsense/Chrome";
import { Announcer, Tickets } from "../nonsense/Extras";
import Tofu from "../nonsense/Tofu";
import { faq, stats, tech } from "../nonsense/copy";
import { burst, mountSparks } from "../nonsense/sparks";
import "../nonsense/nonsense.css";

export default function Home() {
  const root = useRef<HTMLElement>(null);
  const getRoot = useCallback(() => root.current, []);

  useEffect(() => {
    const sc = (window as any).ScrollCraft?.mount(root.current);
    const stopSparks = mountSparks();
    return () => {
      sc?.destroy();
      stopSparks();
    };
  }, []);

  const board = () => {
    const w = innerWidth;
    const h = innerHeight;
    for (let i = 0; i < 6; i++) {
      setTimeout(() => burst(w * (0.15 + Math.random() * 0.7), h * (0.3 + Math.random() * 0.4), 30, 1.3), i * 120);
    }
    toast("탑승 완료. 안전벨트는 없으니 마음을 단단히 묶어 주세요.");
  };

  return (
    <>
      <Chrome getRoot={getRoot} />
      <main ref={root} className="ml">
        {/* 1. 첫 화면 */}
        <section id="top" className="ml-hero">
          <div className="ml-stars" aria-hidden="true" />
          <div className="ml-planet" aria-hidden="true" />
          <div className="ml-moonlet" aria-hidden="true" />
          <div className="ml-wrap ml-hero__grid">
            <div className="ml-hero__copy">
              <h1 className="ml-hero__title" data-g>
                우리는 <em>두부로</em>
                <br />
                달에 갑니다.
              </h1>
              <p className="ml-hero__sub" data-g>
                연료는 간장, 조종사는 비둘기, 목적지는 달 뒷면의 24시 편의점이에요.
              </p>
              <a href="#seats" className="ml-btn ml-btn--pink" data-g>
                두부 3모로 좌석 예약
              </a>
            </div>
            <div className="ml-hero__tofu" data-g>
              <Tofu />
              <p className="ml-hero__hint">눌러 보세요. 말랑해요.</p>
            </div>
          </div>
        </section>

        {/* 2. 오해 */}
        <section className="ml-cut ml-cut--yolk" data-sc-act="flow">
          <div className="ml-wrap">
            <h2 className="ml-mega" data-sc-cue="0.04 0.98 0.3 0.1" data-sc-kinetic="words" data-g>
              인류는 4만 년 동안 두부를 반찬으로 오해했어요.
            </h2>
            <p className="ml-cut__note" data-g>
              두부는 처음부터 로켓이었어요. 아무도 불을 붙여 보지 않았을 뿐이에요.
            </p>
          </div>
        </section>

        {/* 3. 발사대 */}
        <section className="ml-cut ml-cut--pink" data-sc-act="flow">
          <div className="ml-wrap ml-split">
            <figure className="ml-photo" data-sc-reveal="up" data-sc-reveal-at="0.04 0.38" data-g>
              <img
                src={`${import.meta.env.BASE_URL}img/pad.webp`}
                width={1376}
                height={768}
                loading="lazy"
                alt="밤의 로켓 발사대 위에 건물만 한 연두부가 서 있고, 흰 작업복 차림의 기술자들이 올려다보는 사진"
              />
              <figcaption>발사 3초 전으로 추정되는 장면. 실제로는 발사 3년 전이었어요.</figcaption>
            </figure>
            <div>
              <h2 className="ml-h2" data-g>
                그래서
                <br />
                붙여 봤어요.
              </h2>
              <p className="ml-body" data-g>
                경기도 어딘가의 비밀 발사장. 높이 38미터의 연두부가 세 시간 동안 아무 일도 하지 않았어요.
              </p>
              <p className="ml-body" data-g>
                업계는 이것을 ‘역사적인 정지’라고 불러요. 저희는 그냥 ‘1차 시험’이라고 불러요.
              </p>
            </div>
          </div>
        </section>

        {/* 4. 대표이사 */}
        <section className="ml-cut ml-cut--tofu">
          <div className="ml-wrap ml-ceo">
            <div>
              <p className="ml-kicker" data-g>
                대표이사 인사말
              </p>
              <blockquote className="ml-ceo__quote" data-sc-in data-g>
                “구구. 구구구, 구우. 구구구구구.”
              </blockquote>
              <p className="ml-ceo__trans" data-sc-in data-g>
                (통역) 빵 부스러기보다 높은 곳을 보세요. 그곳에 달이 있고, 달에는 더 큰 빵 부스러기가 있어요.
              </p>
              <ul className="ml-ceo__bio" data-sc-in data-sc-stagger="80">
                <li data-g>서울시청 광장 출신</li>
                <li data-g>하버드 대학교 옥상 3년 수료</li>
                <li data-g>세계 비둘기 회의 명예 회장</li>
                <li data-g>날 수 있지만 로켓을 더 좋아함</li>
              </ul>
              <p className="ml-ceo__sign" data-g>
                구구 박사 · 대표이사 겸 수석 조종사
              </p>
            </div>
            <figure className="ml-photo ml-photo--ceo" data-sc-tilt="7" data-g>
              <img
                src={`${import.meta.env.BASE_URL}img/ceo.webp`}
                width={928}
                height={1152}
                loading="lazy"
                alt="정장에 빨간 넥타이를 맨 비둘기가 대표 집무실의 커다란 가죽 의자에 앉아 있는 사진"
              />
              <figcaption>대표 집무실. 의자가 너무 커서 아직 발이 바닥에 닿지 않아요.</figcaption>
            </figure>
          </div>
        </section>

        {/* 5. 핵심 기술 */}
        <section className="ml-cut ml-cut--cobalt">
          <div className="ml-wrap">
            <h2 className="ml-mega ml-mega--light" data-g>
              말랑우주의
              <br />
              핵심 기술
            </h2>
            <ul className="ml-stickers" data-sc-in data-sc-stagger="90">
              {tech.map((t) => (
                <li key={t.name} className="ml-sticker" data-g>
                  <div
                    className={`ml-sticker__card ml-sticker__card--${t.tone}`}
                    style={{ "--r": `${t.tilt}deg` } as React.CSSProperties}
                  >
                    <h3>{t.name}</h3>
                    <p>{t.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. 숫자 */}
        <section className="ml-cut ml-cut--ink">
          <div className="ml-wrap">
            <h2 className="ml-h2" data-g>
              숫자로 보는 말랑우주
            </h2>
            <dl className="ml-board">
              {stats.map((s) => (
                <div key={s.label} className="ml-board__row" data-g>
                  <dt>{s.label}</dt>
                  <dd>
                    <span data-sc-count={s.count}>0</span>
                    <small>{s.unit}</small>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="ml-fine" data-g>
              모든 수치는 구구 대표가 직접 셌어요. 대표는 넷 이상을 세지 못해요.
            </p>
          </div>
        </section>

        {/* 7. 우주비행사 */}
        <section className="ml-cut ml-cut--sky" data-sc-act="flow">
          <div className="ml-wrap ml-astro">
            <figure
              className="ml-photo ml-photo--astro"
              data-sc-reveal="iris"
              data-sc-reveal-at="0.04 0.4"
              data-g
            >
              <img
                src={`${import.meta.env.BASE_URL}img/astro.webp`}
                width={928}
                height={1152}
                loading="lazy"
                alt="사무실 의자 위에 우주 헬멧을 쓴 두부 한 모가 놓여 있는 우주비행사 프로필 사진"
              />
              <figcaption>훈련 3일 차. 헬멧이 머리보다 커서 앞이 잘 안 보인대요.</figcaption>
            </figure>
            <div>
              <h2 className="ml-h2" data-g>
                1기 우주비행사
                <br />
                김연두
              </h2>
              <p className="ml-astro__meta" data-g>
                나이 3일 · 키 6cm · 특기 가만히 있기
              </p>
              <dl className="ml-qa">
                <div data-g>
                  <dt>무섭지 않나요?</dt>
                  <dd>(침묵)</dd>
                </div>
                <div data-g>
                  <dt>달에 가면 제일 먼저 뭘 하고 싶나요?</dt>
                  <dd>(아주 살짝 흔들림)</dd>
                </div>
                <div data-g>
                  <dt>마지막으로 한마디 해 주세요.</dt>
                  <dd>(유통기한이 하루 지남)</dd>
                </div>
              </dl>
              <p className="ml-body" data-g>
                김연두 씨는 인터뷰 내내 한 마디도 하지 않았어요. 전문가들은 이것을 ‘완벽한 침착함’이라고 불러요.
              </p>
            </div>
          </div>
        </section>

        {/* 8. 공식 발표 */}
        <section className="ml-cut ml-cut--yolk">
          <div className="ml-wrap ml-gen">
            <div>
              <h2 className="ml-mega ml-mega--sm" data-g>
                오늘의
                <br />
                공식 발표
              </h2>
              <p className="ml-body" data-g>
                누를 때마다 말랑우주 홍보실이 방금 지어낸 공식 입장을 발표해요. 전부 사실이에요. 오늘만요.
              </p>
            </div>
            <Announcer />
          </div>
        </section>

        {/* 9. 발사 (절정: 관제탑과 로켓은 고정 레이어에서 움직여요) */}
        <section id="launch" className="ml-cut ml-cut--launch" data-sc-act="flow">
          <div className="ml-stars" aria-hidden="true" />
          <div className="ml-wrap ml-launch">
            <p className="ml-launch__over" data-g>
              연두부 1호 발사 관제
            </p>
            <h2 className="ml-launch__word" data-sc-cue="0.04 0.96 0.25 0.12" data-sc-kinetic="words" data-g>
              지구야 안녕
            </h2>
            <p className="ml-body ml-launch__body" data-g>
              카운트다운은 맨 위 관제탑에서 하고 있어요. 소리는 안 나요. 두부는 조용히 떠나요.
            </p>
          </div>
        </section>

        {/* 10. 달 */}
        <section className="ml-moon" data-sc-act="flow">
          <div className="ml-moon__img">
            <img
              src={`${import.meta.env.BASE_URL}img/moon.webp`}
              width={1376}
              height={768}
              loading="lazy"
              alt="달 표면에 홀로 불을 밝힌 편의점과 쇼핑 카트, 그쪽으로 걸어가는 우주비행사, 하늘에 떠오른 지구"
            />
          </div>
          <div className="ml-moon__scrim" aria-hidden="true" />
          <div className="ml-wrap ml-moon__copy">
            <h2 className="ml-h2" data-g>
              도착 예정지
              <br />
              달 뒷면 24시 편의점
            </h2>
            <p className="ml-body" data-g>
              지금 1+1 행사 중이에요. 우주복을 입고 가면 봉투값을 안 받아요. 영업시간은 ‘달이 떠 있는 동안’이에요.
            </p>
          </div>
        </section>

        {/* 11. 좌석 예약 */}
        <section id="seats" className="ml-cut ml-cut--pink">
          <div className="ml-wrap">
            <h2 className="ml-mega" data-g>
              좌석 예약
            </h2>
            <p className="ml-body" data-g>
              현금, 카드, 상품권은 받지 않아요. 아래 적힌 것만 받아요.
            </p>
            <Tickets />
          </div>
        </section>

        {/* 12. 자주 묻는 질문 */}
        <section className="ml-cut ml-cut--ink">
          <div className="ml-wrap ml-faqwrap">
            <h2 className="ml-h2" data-g>
              자주
              <br />
              묻는 질문
            </h2>
            <div className="ml-faq">
              {faq.map((f) => (
                <details key={f.q} data-g>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 13. 마무리 */}
        <section className="ml-close">
          <div className="ml-wrap">
            <h2 className="ml-close__title" data-g>
              지구는 충분히 봤잖아요.
            </h2>
            <button type="button" className="ml-btn ml-btn--mega" onClick={board} data-g>
              지금 두부에 탑승하기
            </button>
          </div>
          <footer className="ml-wrap ml-foot">
            <p>이 사이트의 모든 내용은 100% 헛소리예요. 실제 두부를 발사하지 마세요. 두부에게도 사정이 있어요.</p>
            <p>© 말랑우주항공 · 본사: 구름 위 3층 (엘리베이터 없음)</p>
          </footer>
        </section>
      </main>
    </>
  );
}
