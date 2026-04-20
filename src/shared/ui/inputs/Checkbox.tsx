import type { InputHTMLAttributes, ReactNode } from "react";

/**
 * CheckboxProps
 *
 * 기본 HTML <input type="checkbox"> 속성 대부분을 사용할 수 있다.
 * 단 name은 필수값으로 다시 정의한다.
 */
export type CheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "name" | "type"
> & {
  /**
   * 폼 name (필수)
   */
  name: string;

  /**
   * 체크박스 텍스트
   */
  label?: ReactNode;

  /**
   * input에 추가 class
   */
  inputClassName?: string;

  /**
   * label에 추가 class
   */
  labelClassName?: string;

  /**
   * inline 여부 (기본 true)
   */
  inline?: boolean;
};

/**
 * 공통 Checkbox 컴포넌트 (Bootstrap 5 기준)
 *
 * Bootstrap 5의 form-check 구조를 React 컴포넌트로 감싼 것이다.
 */
export function Checkbox({
  id,
  name,
  value,
  label,
  className,
  inputClassName,
  labelClassName,
  inline = true,
  ...rest
}: CheckboxProps) {
  /**
   * id 생성 규칙
   *
   * id가 없으면
   * name-value 형태로 자동 생성
   *
   * 예)
   * name="status"
   * value="Y"
   *
   * → id="status-Y"
   */
  const resolvedId =
    id ?? (name && value !== undefined && value !== null ? `${name}-${value}` : name);

  /**
   * wrapper class
   *
   * Bootstrap 5 기준:
   * - form-check
   * - form-check-inline (inline일 때)
   */
  const wrapperClassName = [
    "col-auto",
    "form-check",
    inline && "form-check-inline",
    "me-2",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  /**
   * input class
   */
  const resolvedInputClassName = ["form-check-input", inputClassName]
    .filter(Boolean)
    .join(" ");

  /**
   * label class
   */
  const resolvedLabelClassName = ["form-check-label", labelClassName]
    .filter(Boolean)
    .join(" ");

  const inputProps = {
    id: resolvedId,
    name,
    type: "checkbox" as const,
    value: value ?? "",
    className: resolvedInputClassName,
    ...rest,
  };

  const labelProps = resolvedId ? { htmlFor: resolvedId } : {};

  return (
    <div className={wrapperClassName}>
      <input {...inputProps} />
      {label && (
        <label className={resolvedLabelClassName} {...labelProps}>
          {label}
        </label>
      )}
    </div>
  );
}

/**
 * ============================================================
 * Checkbox 사용 방법 예시
 * ============================================================
 *
 * 1️⃣ 가장 기본 사용
 *
 * <Checkbox
 *   name="useYn"
 *   value="Y"
 *   label="사용"
 * />
 *
 *
 * 2️⃣ 기본 체크 상태
 *
 * <Checkbox
 *   name="useYn"
 *   value="Y"
 *   label="사용"
 *   defaultChecked
 * />
 *
 *
 * 3️⃣ React 상태와 연결 (controlled)
 *
 * const [useYn, setUseYn] = useState(false);
 *
 * <Checkbox
 *   name="useYn"
 *   checked={useYn}
 *   onChange={(e) => setUseYn(e.target.checked)}
 *   label="사용 여부"
 * />
 *
 *
 * 4️⃣ disabled
 *
 * <Checkbox
 *   name="useYn"
 *   label="비활성 체크박스"
 *   disabled
 * />
 *
 *
 * 5️⃣ 여러 개 그룹으로 사용
 *
 * <Checkbox name="env" value="E" label="환경" />
 * <Checkbox name="env" value="S" label="안전" />
 * <Checkbox name="env" value="H" label="보건" />
 *
 *
 * 6️⃣ inline / block 형태 제어
 *
 * // 기본 (가로)
 * <Checkbox name="type" value="A" label="A" />
 * <Checkbox name="type" value="B" label="B" />
 *
 * // 세로 (inline=false)
 * <Checkbox name="type" value="A" label="A" inline={false} />
 * <Checkbox name="type" value="B" label="B" inline={false} />
 *
 *
 * 7️⃣ 조회조건 영역 예시 (Bootstrap grid와 함께)
 *
 * <div className="row">
 *   <div className="col-md-4">
 *     <label className="form-label">상태</label>
 *
 *     <Checkbox name="status" value="Y" label="활성" />
 *     <Checkbox name="status" value="N" label="비활성" />
 *   </div>
 * </div>
 *
 *
 * ============================================================
 * 개발자 인수인계 메모
 * ============================================================
 *
 * 1) Bootstrap 5 form-check 구조 사용
 *
 * 2) id가 없으면 name-value 형태로 자동 생성
 *
 * 3) label prop으로 텍스트를 간단히 연결
 *
 * 4) inline 옵션으로 가로/세로 배치 제어 가능
 *
 * 5) 조회조건, 필터 영역, 체크 그룹에서 공통 사용
 */