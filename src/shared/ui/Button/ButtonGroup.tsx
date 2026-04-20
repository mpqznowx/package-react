import { HTMLAttributes, ReactNode } from "react";

/**
 * ButtonGroupProps
 *
 * 역할
 * - 레거시 btn-group 구조를 유지하는 래퍼 컴포넌트
 * - 내부에 Button 여러 개를 묶어서 배치할 때 사용
 *
 * 예)
 * <ButtonGroup>
 *   <Button>Left</Button>
 *   <Button>Middle</Button>
 *   <Button>Right</Button>
 * </ButtonGroup>
 */
type ButtonGroupProps = {
  children?: ReactNode;
  className?: string;
  ariaLabel?: string;
} & HTMLAttributes<HTMLDivElement>;

export default function ButtonGroup({
  children,
  className = "",
  ariaLabel = "button group",
  ...rest
}: ButtonGroupProps) {
  return (
    <div
      className={`btn-group ${className}`.trim()}
      role="group"
      aria-label={ariaLabel}
      {...rest}
    >
      {children}
    </div>
  );
}

/**
 * ===============================
 * 개발자 인수인계 설명
 * ===============================
 *
 * 1) ButtonGroup은 레거시 CSS의 .btn-group 구조를 그대로 유지한다.
 *
 * 2) 내부에는 보통 공통 Button 컴포넌트를 여러 개 넣어 사용한다.
 *
 * 3) HTMLAttributes<HTMLDivElement>를 상속받았기 때문에
 *    className, id, style, data-* 속성 등을 자유롭게 추가할 수 있다.
 *
 * 4) ariaLabel은 접근성용으로 버튼 그룹 설명을 제공한다.
 */