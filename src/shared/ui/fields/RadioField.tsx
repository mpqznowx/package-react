import { Radio } from "../inputs";
import { FormFieldGroup } from "./FormFieldGroup";
import type { RadioProps } from "../inputs/Radio";
import type { FormFieldProps } from "./FormField";

/**
 * 비교를 위해 어떤 값이 와도 문자열로 정규화
 */
const normalizeCode = (value: unknown) => String(value ?? "");

/**
 * RadioField 전용 input 타입
 *
 * items 목록을 돌면서 Radio 여러 개를 자동 생성한다.
 */
type RadioFieldInputProps = Omit<RadioProps, "label" | "defaultChecked"> & {
  /**
   * value로 사용할 key
   *
   * 예) "code"
   */
  valueKey: string;

  /**
   * label로 사용할 key
   *
   * 예) "codeNm"
   */
  labelKey: string;

  /**
   * 라디오 목록 원본 데이터
   */
  items: Record<string, any>[];

  /**
   * 기본 선택값
   */
  defaultChecked?: string | number;
};

type RadioFieldProps = {
  /**
   * 필드 그룹 영역 props
   */
  field: Omit<FormFieldProps, "labelFor" | "children">;

  /**
   * 실제 Radio 그룹 props
   */
  input: RadioFieldInputProps;

  /**
   * true이면
   * - field.required
   * - input.required
   * 를 동시에 적용
   */
  required?: boolean;
};

/**
 * 공통 RadioField 컴포넌트
 *
 * 역할:
 * 1) FormFieldGroup 내부에 Radio 목록 자동 배치
 * 2) items 배열 기준으로 Radio 여러 개 생성
 * 3) defaultChecked 값과 같은 항목을 기본 선택
 */
export function RadioField({ field, input, required }: RadioFieldProps) {
  const resolvedField = required ? { ...field, required: true } : field;
  const resolvedInput = required ? { ...input, required: true } : input;

  /**
   * 특정 라디오 항목이 기본 선택 대상인지 확인
   */
  const isDefaultChecked = (checkCode: unknown) =>
    normalizeCode(resolvedInput.defaultChecked) === normalizeCode(checkCode);

  return (
    <FormFieldGroup {...resolvedField}>
      {resolvedInput.items.map((item) => (
        <Radio
          {...resolvedInput}
          key={String(item[resolvedInput.valueKey])}
          value={item[resolvedInput.valueKey]}
          label={item[resolvedInput.labelKey]}
          defaultChecked={isDefaultChecked(item[resolvedInput.valueKey])}
        />
      ))}
    </FormFieldGroup>
  );
}

/**
 * ============================================================
 * RadioField 사용 방법 예시
 * ============================================================
 *
 * 1️⃣ 기본 사용
 *
 * <RadioField
 *   field={{ label: "상태" }}
 *   input={{
 *     name: "status",
 *     valueKey: "code",
 *     labelKey: "codeNm",
 *     items: [
 *       { code: "Y", codeNm: "사용" },
 *       { code: "N", codeNm: "미사용" },
 *     ],
 *   }}
 * />
 *
 *
 * 2️⃣ 기본 선택값 지정
 *
 * <RadioField
 *   field={{ label: "상태" }}
 *   input={{
 *     name: "status",
 *     valueKey: "code",
 *     labelKey: "codeNm",
 *     items: [
 *       { code: "Y", codeNm: "사용" },
 *       { code: "N", codeNm: "미사용" },
 *     ],
 *     defaultChecked: "Y",
 *   }}
 * />
 *
 *
 * 3️⃣ 필수값 사용
 *
 * <RadioField
 *   field={{ label: "구분" }}
 *   input={{
 *     name: "type",
 *     valueKey: "code",
 *     labelKey: "codeNm",
 *     items: [
 *       { code: "A", codeNm: "일반" },
 *       { code: "B", codeNm: "특수" },
 *     ],
 *   }}
 *   required
 * />
 *
 *
 * 4️⃣ onChange 사용
 *
 * <RadioField
 *   field={{ label: "노출 여부" }}
 *   input={{
 *     name: "displayYn",
 *     valueKey: "value",
 *     labelKey: "label",
 *     items: [
 *       { value: "Y", label: "노출" },
 *       { value: "N", label: "비노출" },
 *     ],
 *     onChange: (e) => {
 *       console.log(e.target.value);
 *     },
 *   }}
 * />
 *
 *
 * ============================================================
 * 개발자 인수인계 메모
 * ============================================================
 *
 * 1) FormFieldGroup + Radio 목록 조합을 자주 쓰기 때문에 만든 편의 컴포넌트
 *
 * 2) items 배열과 valueKey / labelKey를 이용해 Radio 여러 개를 자동 생성한다
 *
 * 3) defaultChecked 값과 같은 항목에만 기본 선택을 준다
 *
 * 4) required=true 이면 field.required / input.required를 동시에 반영한다
 *
 * 5) 화면에서는 Radio를 직접 반복 렌더링하기보다 RadioField를 우선 사용하는 방식으로 통일 가능하다
 */