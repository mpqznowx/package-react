import clsx from "clsx";
import type { ReactNode } from "react";

/**
 * FormFieldGroupProps
 *
 * label + 여러 input(row 구조)을 묶는 그룹 컴포넌트
 */
export type FormFieldGroupProps = {
  /**
   * 라벨 텍스트
   */
  label: ReactNode;

  /**
   * 필수 여부
   */
  required?: boolean;

  /**
   * 바깥 wrapper class
   */
  className?: string;

  /**
   * 내부 input 그룹 (여러 개 가능)
   */
  children: ReactNode;
};

/**
 * 공통 FormFieldGroup 컴포넌트
 *
 * 역할:
 * 1) label 출력 (htmlFor 없음)
 * 2) 여러 input을 row 형태로 배치
 * 3) 체크박스 / 라디오 / 기간 선택 등에 사용
 */
export function FormFieldGroup({
  label,
  required = false,
  className,
  children,
}: FormFieldGroupProps) {
  const labelClassName = clsx("label", required && "required");

  return (
    <div className={className}>
      <div className="form-custom">
        <span className={labelClassName}>{label}</span>

        <div className="row align-items-center mx-0">
          {children}
        </div>
      </div>
    </div>
  );
}

/**
 * ============================================================
 * FormFieldGroup 사용 방법 예시
 * ============================================================
 *
 * 1️⃣ Checkbox 그룹
 *
 * <FormFieldGroup label="구분" required>
 *   <Checkbox name="type" value="A" label="A" />
 *   <Checkbox name="type" value="B" label="B" />
 *   <Checkbox name="type" value="C" label="C" />
 * </FormFieldGroup>
 *
 *
 * 2️⃣ Radio 그룹
 *
 * <FormFieldGroup label="상태">
 *   <Radio name="status" value="Y" label="사용" />
 *   <Radio name="status" value="N" label="미사용" />
 * </FormFieldGroup>
 *
 *
 * 3️⃣ 기간 선택 (2개 input)
 *
 * <FormFieldGroup label="기간">
 *   <div className="col-md-5">
 *     <Input name="startDate" />
 *   </div>
 *   <div className="col-md-2 text-center">~</div>
 *   <div className="col-md-5">
 *     <Input name="endDate" />
 *   </div>
 * </FormFieldGroup>
 *
 *
 * 4️⃣ Select + Input 조합
 *
 * <FormFieldGroup label="검색조건">
 *   <div className="col-md-4">
 *     <Select name="type" />
 *   </div>
 *   <div className="col-md-8">
 *     <Input name="keyword" />
 *   </div>
 * </FormFieldGroup>
 *
 *
 * ============================================================
 * 개발자 인수인계 메모
 * ============================================================
 *
 * 1) FormField는 단일 input용, FormFieldGroup은 복수 input용
 *
 * 2) label은 htmlFor 없이 span으로 처리
 *
 * 3) 내부 children은 Bootstrap row 구조로 배치
 *
 * 4) form-group(BS4)는 제거하고 form-custom 기준으로 통일
 *
 * 5) Checkbox / Radio / 기간 입력 등에서 사용
 */