import type { LabelHTMLAttributes } from "react";

/**
 * SrOnlyLabelProps
 *
 * 화면에는 보이지 않지만,
 * 스크린리더(접근성)에서는 읽히는 label 컴포넌트
 */
export type SrOnlyLabelProps = Omit<
  LabelHTMLAttributes<HTMLLabelElement>,
  "children" | "htmlFor"
> & {
  /**
   * label 텍스트 (필수)
   */
  label: string;

  /**
   * 연결할 input id (필수)
   */
  htmlFor: string;
};

/**
 * 접근성용 숨김 label 컴포넌트
 *
 * - 화면에는 보이지 않음
 * - 스크린리더에서는 읽힘
 * - sr-only (레거시) + visually-hidden (BS5) 모두 대응
 */
export function SrOnlyLabel({
  label,
  htmlFor,
  className,
  ...rest
}: SrOnlyLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={["sr-only", "visually-hidden", className]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {label}
    </label>
  );
}

/**
 * ============================================================
 * SrOnlyLabel 사용 방법 예시
 * ============================================================
 *
 * 1️⃣ 기본 사용
 *
 * <SrOnlyLabel htmlFor="username" label="아이디" />
 * <Input name="username" />
 *
 *
 * 2️⃣ 검색 input에서 label 숨기기
 *
 * <SrOnlyLabel htmlFor="search" label="검색어 입력" />
 * <Input name="search" placeholder="검색어를 입력하세요" />
 *
 *
 * 3️⃣ Select와 함께 사용
 *
 * <SrOnlyLabel htmlFor="region" label="지역 선택" />
 * <Select name="region" />
 *
 *
 * 4️⃣ 커스텀 class 추가
 *
 * <SrOnlyLabel
 *   htmlFor="email"
 *   label="이메일"
 *   className="custom-hidden-label"
 * />
 *
 *
 * ============================================================
 * 개발자 인수인계 메모
 * ============================================================
 *
 * 1) sr-only (레거시) + visually-hidden (Bootstrap 5) 모두 적용
 *
 * 2) 화면에는 보이지 않지만 접근성(스크린리더)을 위해 필수
 *
 * 3) FormField 없이 단독 input 사용할 때 label 연결용으로 사용
 *
 * 4) htmlFor는 반드시 input id와 동일해야 한다
 */