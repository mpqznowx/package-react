import type { InputHTMLAttributes, ReactNode } from "react";

/**
 * RadioProps
 *
 * 기본 HTML <input type="radio"> 속성 대부분을 사용할 수 있다.
 * 단 name은 필수값으로 정의한다.
 */
export type RadioProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "name" | "type"
> & {
  /**
   * 폼 name (필수)
   */
  name: string;

  /**
   * 라디오 텍스트
   */
  label?: ReactNode;

  /**
   * input 추가 class
   */
  inputClassName?: string;

  /**
   * label 추가 class
   */
  labelClassName?: string;

  /**
   * inline 여부 (기본 true)
   */
  inline?: boolean;
};

/**
 * 공통 Radio 컴포넌트 (Bootstrap 5 기준)
 *
 * Checkbox와 동일한 form-check 구조 사용
 */
export function Radio({
  id,
  name,
  value,
  label,
  className,
  inputClassName,
  labelClassName,
  inline = true,
  ...rest
}: RadioProps) {
  /**
   * id 생성 규칙
   *
   * id가 없으면 name-value 형태로 자동 생성
   */
  const resolvedId =
    id ?? (name && value !== undefined && value !== null ? `${name}-${value}` : name);

  /**
   * wrapper class
   *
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
    type: "radio" as const,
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
 * Radio 사용 방법 예시
 * ============================================================
 *
 * 1️⃣ 기본 사용
 *
 * <Radio name="gender" value="M" label="남자" />
 * <Radio name="gender" value="F" label="여자" />
 *
 *
 * 2️⃣ 기본 선택 상태
 *
 * <Radio name="gender" value="M" label="남자" defaultChecked />
 * <Radio name="gender" value="F" label="여자" />
 *
 *
 * 3️⃣ React 상태와 연결 (controlled)
 *
 * const [gender, setGender] = useState("M");
 *
 * <Radio
 *   name="gender"
 *   value="M"
 *   label="남자"
 *   checked={gender === "M"}
 *   onChange={(e) => setGender(e.target.value)}
 * />
 *
 * <Radio
 *   name="gender"
 *   value="F"
 *   label="여자"
 *   checked={gender === "F"}
 *   onChange={(e) => setGender(e.target.value)}
 * />
 *
 *
 * 4️⃣ disabled
 *
 * <Radio name="type" value="A" label="A 타입" disabled />
 *
 *
 * 5️⃣ inline / block 형태 제어
 *
 * // 가로 (기본)
 * <Radio name="type" value="A" label="A" />
 * <Radio name="type" value="B" label="B" />
 *
 * // 세로
 * <Radio name="type" value="A" label="A" inline={false} />
 * <Radio name="type" value="B" label="B" inline={false} />
 *
 *
 * 6️⃣ 조회조건 영역 예시
 *
 * <div className="row">
 *   <div className="col-md-4">
 *     <label className="form-label">구분</label>
 *
 *     <Radio name="status" value="Y" label="활성" />
 *     <Radio name="status" value="N" label="비활성" />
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
 * 2) Checkbox와 동일한 구조로 통일 (유지보수 용이)
 *
 * 3) id가 없으면 name-value 형태로 자동 생성
 *
 * 4) inline 옵션으로 가로/세로 배치 제어 가능
 *
 * 5) 라디오 그룹은 동일한 name을 사용해야 정상 동작
 */