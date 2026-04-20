import { Select } from "../inputs";
import { FormField } from "./FormField";
import type { FormFieldProps } from "@shared/types";
import type { SelectProps } from "@shared/types";

/**
 * SelectField 전용 items 입력 타입
 *
 * items 배열에서 어떤 키를 value / label로 사용할지 지정한다.
 */
type SelectFieldInputProps = SelectProps & {
  /**
   * value로 사용할 키 이름
   *
   * 예) "code"
   */
  valueKey: string;

  /**
   * label로 사용할 키 이름
   *
   * 예) "codeNm"
   */
  labelKey: string;

  /**
   * 실제 원본 데이터 배열
   */
  items: Record<string, any>[];
};

type SelectFieldProps = {
  /**
   * 필드 영역 props
   */
  field: Omit<FormFieldProps, "labelFor" | "children">;

  /**
   * 실제 Select props + items 매핑 정보
   */
  input: SelectFieldInputProps;

  /**
   * true이면
   * - field.required
   * - input.required
   * 를 동시에 적용
   */
  required?: boolean;
};

/**
 * 공통 SelectField 컴포넌트
 *
 * 역할:
 * 1) FormField 내부에 Select 자동 배치
 * 2) labelFor를 select id/name 기준으로 자동 연결
 * 3) items + valueKey + labelKey를 Select용 props로 변환
 * 4) required를 field/input 양쪽에 동시에 반영
 */
export function SelectField({ field, input, required }: SelectFieldProps) {
  const resolvedField = required ? { ...field, required: true } : field;
  const resolvedInput = required ? { ...input, required: true } : input;
  const labelFor = resolvedInput.id ?? resolvedInput.name;

  return (
    <FormField labelFor={labelFor} {...resolvedField}>
      <Select
        {...resolvedInput}
        code={resolvedInput.valueKey}
        label={resolvedInput.labelKey}
        options={resolvedInput.items}
      />
    </FormField>
  );
}

/**
 * ============================================================
 * SelectField 사용 방법 예시
 * ============================================================
 *
 * 1️⃣ 가장 기본 사용
 *
 * <SelectField
 *   field={{ label: "상태" }}
 *   input={{
 *     name: "status",
 *     valueKey: "value",
 *     labelKey: "label",
 *     items: [
 *       { value: "Y", label: "사용" },
 *       { value: "N", label: "미사용" },
 *     ],
 *   }}
 * />
 *
 *
 * 2️⃣ 공통코드 데이터 사용
 *
 * <SelectField
 *   field={{ label: "구분" }}
 *   input={{
 *     name: "type",
 *     valueKey: "code",
 *     labelKey: "codeNm",
 *     items: [
 *       { code: "A", codeNm: "전체" },
 *       { code: "B", codeNm: "일반" },
 *     ],
 *   }}
 * />
 *
 *
 * 3️⃣ 필수값 사용
 *
 * <SelectField
 *   field={{ label: "지역" }}
 *   input={{
 *     name: "region",
 *     valueKey: "value",
 *     labelKey: "label",
 *     items: [
 *       { value: "seoul", label: "서울" },
 *       { value: "incheon", label: "인천" },
 *     ],
 *   }}
 *   required
 * />
 *
 *
 * 4️⃣ placeholder / allowClear 사용
 *
 * <SelectField
 *   field={{ label: "부서" }}
 *   input={{
 *     name: "dept",
 *     placeholder: "부서를 선택하세요",
 *     allowClear: true,
 *     valueKey: "deptCd",
 *     labelKey: "deptNm",
 *     items: [
 *       { deptCd: "HR", deptNm: "인사" },
 *       { deptCd: "DEV", deptNm: "개발" },
 *     ],
 *   }}
 * />
 *
 *
 * 5️⃣ Bootstrap grid와 함께 사용
 *
 * <div className="row">
 *   <div className="col-md-6">
 *     <SelectField
 *       field={{ label: "지역" }}
 *       input={{
 *         name: "region",
 *         valueKey: "value",
 *         labelKey: "label",
 *         items: [
 *           { value: "seoul", label: "서울" },
 *           { value: "incheon", label: "인천" },
 *         ],
 *       }}
 *     />
 *   </div>
 * </div>
 *
 *
 * ============================================================
 * 개발자 인수인계 메모
 * ============================================================
 *
 * 1) FormField + Select 조합을 자주 쓰기 때문에 만든 편의 컴포넌트
 *
 * 2) labelFor는 input.id가 있으면 id, 없으면 name을 사용한다
 *
 * 3) required=true 이면 field.required / input.required를 동시에 반영한다
 *
 * 4) items 배열과 valueKey / labelKey를 이용해
 *    Select의 code / label / options props로 자동 변환한다
 *
 * 5) 화면에서는 FormField와 Select를 직접 조합하지 않고
 *    SelectField를 우선 사용하는 방식으로 통일 가능하다
 */