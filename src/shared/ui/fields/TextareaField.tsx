import { FormField } from "./FormField";
import { Textarea } from "../inputs";
import type { FormFieldProps } from "@shared/types";
import type { TextareaProps } from "@shared/types";

/**
 * TextareaFieldProps
 *
 * FormField + Textarea를 한 번에 묶어서 사용하는 편의 컴포넌트
 */
type TextareaFieldProps = {
  /**
   * 필드 영역 props
   */
  field: Omit<FormFieldProps, "labelFor" | "children">;

  /**
   * 실제 Textarea props
   */
  input: TextareaProps;

  /**
   * true이면
   * - field.required
   * - input.required
   * 를 동시에 적용
   */
  required?: boolean;
};

/**
 * 공통 TextareaField 컴포넌트
 *
 * 역할:
 * 1) FormField 내부에 Textarea 자동 배치
 * 2) labelFor를 textarea id/name 기준으로 자동 연결
 * 3) required를 field/input 양쪽에 동시에 반영
 */
export function TextareaField({
  field,
  input,
  required,
}: TextareaFieldProps) {
  const resolvedField = required ? { ...field, required: true } : field;
  const resolvedInput = required ? { ...input, required: true } : input;
  const labelFor = resolvedInput.id ?? resolvedInput.name;

  return (
    <FormField labelFor={labelFor} {...resolvedField}>
      <Textarea {...resolvedInput} />
    </FormField>
  );
}

/**
 * ============================================================
 * TextareaField 사용 방법 예시
 * ============================================================
 *
 * 1️⃣ 가장 기본 사용
 *
 * <TextareaField
 *   field={{ label: "내용" }}
 *   input={{ name: "content" }}
 * />
 *
 *
 * 2️⃣ rows 지정
 *
 * <TextareaField
 *   field={{ label: "내용" }}
 *   input={{
 *     name: "content",
 *     rows: 3,
 *   }}
 * />
 *
 *
 * 3️⃣ placeholder 지정
 *
 * <TextareaField
 *   field={{ label: "비고" }}
 *   input={{
 *     name: "remark",
 *     placeholder: "비고를 입력하세요",
 *   }}
 * />
 *
 *
 * 4️⃣ 필수값 사용
 *
 * <TextareaField
 *   field={{ label: "설명" }}
 *   input={{ name: "description" }}
 *   required
 * />
 *
 *
 * 5️⃣ Bootstrap grid와 함께 사용
 *
 * <div className="row">
 *   <div className="col-md-6">
 *     <TextareaField
 *       field={{ label: "내용" }}
 *       input={{ name: "content" }}
 *     />
 *   </div>
 * </div>
 *
 *
 * ============================================================
 * 개발자 인수인계 메모
 * ============================================================
 *
 * 1) FormField + Textarea 조합을 자주 쓰기 때문에 만든 편의 컴포넌트
 *
 * 2) labelFor는 input.id가 있으면 id, 없으면 name을 사용한다
 *
 * 3) required=true 이면 field.required / input.required를 동시에 반영한다
 *
 * 4) 화면에서는 FormField와 Textarea를 직접 조합하지 않고
 *    TextareaField를 우선 사용하는 방식으로 통일 가능하다
 */