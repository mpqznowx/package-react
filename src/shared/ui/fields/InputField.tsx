import { FormField } from "./FormField";
import { Input } from "../inputs";
import type { ReactNode, CSSProperties } from "react";
import type { FormFieldProps } from "./FormField";
import type { InputProps } from "../inputs/Input";

/**
 * InputFieldProps
 *
 * FormField + Input를 한 번에 묶어서 사용하는 편의 컴포넌트
 *
 * 확장 포인트:
 * 1) field가 있으면 기존처럼 FormField + Input 구조
 * 2) field가 없으면 Input만 단독 렌더링
 * 3) addonAfter를 통해 input-group-text 추가 가능
 * 4) groupClassName / groupStyle 로 input-group 제어 가능
 */
type InputFieldProps = {
  /**
   * 필드 영역 props
   *
   * label, className, required 등을 전달
   * - FormFieldGroup 내부에서 사용할 때는 생략 가능
   */
  field?: Omit<FormFieldProps, "labelFor" | "children">;

  /**
   * 실제 Input props
   */
  input: InputProps;

  /**
   * true이면
   * - field.required
   * - input.required
   * 를 동시에 적용
   */
  required?: boolean;

  /**
   * input-group 뒤쪽 addon
   * 예: 시간, 분, %, kg
   */
  addonAfter?: ReactNode;

  /**
   * input-group class
   */
  groupClassName?: string;

  /**
   * input-group style
   */
  groupStyle?: CSSProperties;
};

/**
 * 공통 InputField 컴포넌트
 *
 * 역할:
 * 1) FormField 내부에 Input 자동 배치
 * 2) labelFor를 input id/name 기준으로 자동 연결
 * 3) required를 field/input 양쪽에 동시에 반영
 * 4) FormFieldGroup 내부에서도 InputField만으로 조합 가능하게 확장
 */
export function InputField({
  field,
  input,
  required,
  addonAfter,
  groupClassName,
  groupStyle,
}: InputFieldProps) {
  const resolvedField =
    required && field ? { ...field, required: true } : field;
  const resolvedInput = required ? { ...input, required: true } : input;
  const labelFor = resolvedInput.id ?? resolvedInput.name;

  const inputNode = addonAfter ? (
    <div
      className={groupClassName ?? "input-group input-group-sm"}
      style={groupStyle}
    >
      <Input {...resolvedInput} />
      <span className="input-group-text">{addonAfter}</span>
    </div>
  ) : (
    <Input {...resolvedInput} />
  );

  if (!resolvedField) {
    return inputNode;
  }

  return (
    <FormField labelFor={labelFor} {...resolvedField}>
      {inputNode}
    </FormField>
  );
}
