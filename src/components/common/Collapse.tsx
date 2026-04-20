import { ReactNode, useEffect, useRef, useState } from "react";

/**
 * CollapseProps
 *
 *  역할
 * - Bootstrap collapse JS를 대체하는 공통 컴포넌트
 * - isOpen 값에 따라 height를 0 ↔ scrollHeight로 바꾸며 애니메이션 처리
 */
type CollapseProps = {
  /**
   * 열림/닫힘 여부
   * - true  : 펼침
   * - false : 접힘
   */
  isOpen: boolean;

  /**
   * 내부 콘텐츠
   */
  children: ReactNode;

  /**
   * 애니메이션 시간(ms)
   * 기본값: 200
   */
  duration?: number;

  /**
   * 추가 className
   */
  className?: string;
};

/**
 * height 애니메이션 Collapse (Bootstrap JS 대체)
 *
 * 동작 원리
 * - isOpen=true  → scrollHeight까지 펼친 뒤 "auto"로 전환
 * - isOpen=false → 현재 높이(scrollHeight)에서 0으로 접힘
 *
 * 왜 필요한가?
 * CSS만으로는 height: auto 애니메이션이 안 되기 때문에,
 * 실제 높이(scrollHeight)를 계산해서 숫자 px 값으로 애니메이션한 뒤,
 * 펼쳐진 상태에서는 다시 auto로 바꿔준다.
 */
export default function Collapse({
  isOpen,
  children,
  duration = 200,
  className = "",
}: CollapseProps) {
  /**
   * 실제 콘텐츠 높이를 재기 위한 내부 div ref
   */
  const innerRef = useRef<HTMLDivElement | null>(null);

  /**
   * height state
   * - number : 애니메이션 중 px 값
   * - "auto" : 완전히 펼쳐진 상태
   */
  const [height, setHeight] = useState<number | "auto">(isOpen ? "auto" : 0);

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;

    if (isOpen) {
      /**
       * 펼칠 때
       * 1) 현재 콘텐츠 전체 높이(scrollHeight)를 구함
       * 2) 그 높이까지 애니메이션
       * 3) 애니메이션 끝나면 auto로 바꿔서 유연하게 유지
       */
      const full = el.scrollHeight;

      setHeight(full);

      const t = window.setTimeout(() => {
        setHeight("auto");
      }, duration);

      return () => window.clearTimeout(t);
    } else {
      /**
       * 접을 때
       * 1) 먼저 현재 전체 높이를 px로 고정
       * 2) 다음 프레임에서 0으로 변경
       *    → 이렇게 해야 브라우저가 "full → 0" 애니메이션을 인식함
       */
      const full = el.scrollHeight;

      setHeight(full);

      const raf = window.requestAnimationFrame(() => {
        setHeight(0);
      });

      return () => window.cancelAnimationFrame(raf);
    }
  }, [isOpen, duration]);

  return (
    <div
      className={className}
      style={{
        height: height === "auto" ? "auto" : `${height}px`,
        overflow: "hidden",
        transition: `height ${duration}ms ease`,
      }}
      aria-hidden={!isOpen}
    >
      <div ref={innerRef}>{children}</div>
    </div>
  );
}

/**
 * ===============================
 * 개발자 인수인계 메모
 * ===============================
 *
 * 1) 이 컴포넌트는 Bootstrap의 collapse JS를 대체한다.
 *
 * 2) isOpen 값에 따라 내부 콘텐츠 높이(scrollHeight)를 계산해서
 *    height를 0 ↔ 숫자(px) ↔ auto 로 변경한다.
 *
 * 3) 펼칠 때는:
 *    scrollHeight까지 애니메이션 → 끝나면 auto
 *
 * 4) 접을 때는:
 *    scrollHeight로 고정 → 다음 프레임에서 0으로 변경
 *    (브라우저가 애니메이션을 정상 인식하도록 하기 위함)
 */