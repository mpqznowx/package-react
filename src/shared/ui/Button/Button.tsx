import { MouseEvent, ReactNode, ElementType } from "react";

/**
 * ButtonProps
 *
 * 공통 Button 컴포넌트의 props 타입
 *
 * as:
 * - "button" : 일반 버튼
 * - "a"      : 외부 링크/다운로드
 * - Link 등 컴포넌트 : 내부 페이지 이동
 *
 * 타입을 너무 복잡하게 잡지 않고,
 * 입문자도 이해할 수 있는 수준에서 넉넉하게 정의한다.
 */
type ButtonProps = {
  as?: "button" | "a" | ElementType;
  type?: string; // 기본: outDefault → btn-outDefault
  variant?: "type" | "type02" | string;
  size?: "small";
  disabled?: boolean;
  className?: string;
  children?: ReactNode;
  onClick?: (e: MouseEvent<HTMLElement>) => void;

  /**
   * href, to, target 등은
   * a / Link / 기타 컴포넌트로 넘겨야 하므로
   * 나머지 props를 허용한다.
   */
  [key: string]: unknown;
};

/**
 * [공통 Button 최종버전]
 *
 * - 레거시 CSS(btn, btn-outDefault, type/type02, btn-small, disabled)를 그대로 유지
 * - as prop으로 렌더 타입 통일
 *    1) as="button"(기본): 클릭 액션
 *    2) as="a": 외부 링크/다운로드
 *    3) as={Link}: SPA 내부 라우팅 이동
 *
 * - disabled 처리
 *    - button: disabled 속성
 *    - a/Link: disabled 클래스 + 클릭 방지 + aria-disabled
 */
export default function Button({
  as = "button",
  type = "outDefault",
  variant,
  size,
  disabled = false,
  className = "",
  children,
  onClick,
  ...rest
}: ButtonProps) {
  /**
   * 레거시 클래스 조립
   *
   * 예)
   * btn btn-outDefault type btn-small disabled
   */
  const classes = [
    "btn",
    `btn-${type}`,
    variant || "",
    size === "small" ? "btn-small" : "",
    as !== "button" && disabled ? "disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  /**
   * a / Link 계열에서 disabled면 클릭 차단
   */
  const handleClick = (e: MouseEvent<HTMLElement>) => {
    if (disabled && as !== "button") {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    onClick?.(e);
  };

  /**
   * button 태그 렌더링
   */
  if (as === "button") {
    return (
      <button
        type="button"
        className={classes}
        disabled={disabled}
        onClick={onClick as React.MouseEventHandler<HTMLButtonElement> | undefined}
        {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {children}
      </button>
    );
  }

  /**
   * a 태그 렌더링
   */
  if (as === "a") {
    return (
      <a
        role="button"
        className={classes}
        aria-disabled={disabled ? "true" : "false"}
        onClick={handleClick as React.MouseEventHandler<HTMLAnchorElement>}
        {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </a>
    );
  }

  /**
   * Link 같은 컴포넌트(as={Link}) 처리
   *
   * 예)
   * <Button as={Link} to="/users" />
   */
  const Comp = as as ElementType;

  return (
    <Comp
      className={classes}
      aria-disabled={disabled ? "true" : "false"}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/**
 * ===============================
 * 개발자 인수인계 설명
 * ===============================
 *
 * 1) 이 Button은 레거시 CSS 클래스를 그대로 유지한다.
 *    - btn
 *    - btn-outDefault
 *    - type / type02
 *    - btn-small
 *    - disabled
 *
 * 2) as prop으로 렌더링 방식을 통일한다.
 *    - as="button" : 일반 클릭 버튼
 *    - as="a"      : 외부 링크 / 다운로드
 *    - as={Link}   : react-router 내부 이동
 *
 * 3) disabled 동작
 *    - button은 disabled 속성으로 처리
 *    - a/Link는 disabled 속성이 없으므로
 *      class="disabled" + 클릭 방지 + aria-disabled로 처리
 *
 * 4) 타입은 입문자 친화적으로 넉넉하게 잡았다.
 *    - href, to, target 같은 속성을 자유롭게 전달할 수 있다.
 */