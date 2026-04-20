import { FormField } from "./FormField";
import { FileInput } from "../inputs/FileInput";
import type { FormFieldProps } from "./FormField";
import type { FileInputProps } from "../inputs/FileInput";

/**
 * FileInputFieldProps
 *
 * FormField + FileInput를 한 번에 묶어서 사용하는 편의 컴포넌트
 */
type FileInputFieldProps = {
  /**
   * 필드 영역 props
   */
  field: Omit<FormFieldProps, "labelFor" | "children">;

  /**
   * 실제 FileInput props
   */
  input: FileInputProps;

  /**
   * true이면
   * - field.required
   * - input.required
   * 를 동시에 적용
   */
  required?: boolean;
};

/**
 * 공통 FileInputField 컴포넌트
 *
 * 역할:
 * 1) FormField 내부에 FileInput 자동 배치
 * 2) labelFor를 input id/name 기준으로 자동 연결
 * 3) required를 field/input 양쪽에 동시에 반영
 */
export function FileInputField({
  field,
  input,
  required,
}: FileInputFieldProps) {
  const resolvedField = required ? { ...field, required: true } : field;
  const resolvedInput = required ? { ...input, required: true } : input;
  const labelFor = resolvedInput.id ?? resolvedInput.name;

  return (
    <FormField labelFor={labelFor} {...resolvedField}>
      <FileInput {...resolvedInput} />
    </FormField>
  );
}

/**
 * ============================================================
 * FileInputField 사용 방법 예시
 * ============================================================
 *
 * 1️⃣ 기본 사용
 *
 * <FileInputField
 *   field={{ label: "첨부파일" }}
 *   input={{ name: "attachFile" }}
 * />
 *
 *
 * 2️⃣ 안내 문구 사용
 *
 * <FileInputField
 *   field={{ label: "첨부파일" }}
 *   input={{
 *     name: "attachFile",
 *     alertText: [
 *       "첨부파일은 10MB 이하만 업로드 가능합니다.",
 *       "jpg, png, pdf 파일만 허용됩니다.",
 *     ],
 *   }}
 * />
 *
 *
 * 3️⃣ 수정 화면에서 기존 파일 표시
 *
 * <FileInputField
 *   field={{ label: "첨부파일" }}
 *   input={{
 *     name: "attachFile",
 *     initialFile: {
 *       ORIGINAL_FILE_NAME: "사업계획서.pdf",
 *       UPLOAD_FILE_NAME: "20260317_abc123.pdf",
 *     },
 *   }}
 * />
 *
 *
 * 4️⃣ 필수값 사용
 *
 * <FileInputField
 *   field={{ label: "첨부파일" }}
 *   input={{ name: "attachFile" }}
 *   required
 * />
 *
 *
 * ============================================================
 * 개발자 인수인계 메모
 * ============================================================
 *
 * 1) FormField + FileInput 조합을 자주 쓰기 때문에 만든 편의 컴포넌트
 *
 * 2) 실제 업로드/다운로드 로직은 FileInput 컴포넌트가 담당한다
 *
 * 3) FileInputField는 label, required, layout 연결 역할만 담당한다
 *
 * 4) labelFor는 input.id가 있으면 id, 없으면 name을 사용한다
 *
 * 5) 화면에서는 FormField와 FileInput을 직접 조합하지 않고
 *    FileInputField를 우선 사용하는 방식으로 통일 가능하다
 */