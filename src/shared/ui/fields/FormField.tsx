import type { ReactNode } from "react";

/**
 * FormFieldProps
 *
 * label + input 영역을 묶어주는 공통 필드 래퍼
 */
export type FormFieldProps = {
  /**
   * 라벨 텍스트
   */
  label: ReactNode;

  /**
   * label과 연결할 input id
   */
  labelFor?: string;

  /**
   * 바깥 wrapper class
   */
  className?: string;

  /**
   * 필수 여부
   */
  required?: boolean;

  /**
   * 실제 입력 컴포넌트
   */
  children: ReactNode;
};

/**
 * 공통 FormField 컴포넌트
 *
 * 역할:
 * 1) label 출력
 * 2) required 클래스 처리
 * 3) input / select / textarea 등 공통 레이아웃 제공
 */
export function FormField({
  label,
  labelFor,
  className,
  required = false,
  children,
}: FormFieldProps) {
  const resolvedLabelClassName = [required ? "required" : "", "label"]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={className}>
      <div className="form-custom">
        <label htmlFor={labelFor} className={resolvedLabelClassName}>
          {label}
        </label>
        {children}
      </div>
    </div>
  );
}

/**
 * ============================================================
 * FormField 사용 방법 예시
 * ============================================================
 *
 * 1️⃣ Input과 함께 사용
 *
 * <FormField label="이름" labelFor="userName">
 *   <Input name="userName" />
 * </FormField>
 *
 *
 * 2️⃣ 필수값 표시
 *
 * <FormField label="아이디" labelFor="userId" required>
 *   <Input name="userId" />
 * </FormField>
 *
 *
 * 3️⃣ Select와 함께 사용
 *
 * <FormField label="지역" labelFor="region">
 *   <Select
 *     name="region"
 *     options={[
 *       { value: "seoul", label: "서울" },
 *       { value: "incheon", label: "인천" },
 *     ]}
 *   />
 * </FormField>
 *
 *
 * 4️⃣ Textarea와 함께 사용
 *
 * <FormField label="내용" labelFor="content">
 *   <Textarea name="content" rows={4} />
 * </FormField>
 *
 *
 * 5️⃣ Bootstrap grid와 함께 사용
 *
 * <div className="row">
 *   <div className="col-md-6">
 *     <FormField label="이름" labelFor="userName" required>
 *       <Input name="userName" />
 *     </FormField>
 *   </div>
 * </div>
 *
 *
 * ============================================================
 * 개발자 인수인계 메모
 * ============================================================
 *
 * 1) label + 입력 컴포넌트를 묶는 공통 래퍼다.
 *
 * 2) required=true 이면 label에 required 클래스를 추가한다.
 *
 * 3) Bootstrap 4의 form-group 대신 현재 프로젝트 공통 wrapper인
 *    form-custom 구조로 정리했다.
 *
 * 4) children에는 Input, Select, Checkbox, Radio, Textarea 등을 넣어 사용한다.
 *
 * 5) labelFor는 내부 input의 id와 맞추는 것을 권장한다.
 */