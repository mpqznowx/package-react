import clsx from "clsx";

import { Select } from "../inputs";
import type { SelectProps } from "@shared/types";
import { Input } from "../inputs";
import type { InputProps } from "../inputs/Input";
import { FormFieldGroup } from "./FormFieldGroup";
import type { FormFieldProps } from "./FormField";

/**
 * SelectInputFieldProps
 *
 * Select + Input를 한 줄에 묶어서 사용하는 조합형 필드 컴포넌트
 */
type SelectInputFieldProps = {
  /**
   * 필드 그룹 영역 props
   */
  field: Omit<FormFieldProps, "labelFor" | "children">;

  /**
   * 조합형 입력 props
   */
  input: {
    /**
     * Select 영역 props
     */
    select: Omit<SelectProps, "label"> & {
      /**
       * 접근성용 숨김 label 텍스트
       */
      label: string;

      /**
       * value로 사용할 key
       */
      valueKey: string;

      /**
       * label로 사용할 key
       */
      labelKey: string;

      /**
       * Select 목록 데이터
       */
      items: Record<string, any>[];
    };

    /**
     * Input 영역 props
     */
    input: InputProps & {
      /**
       * 접근성용 숨김 label 텍스트
       */
      label: string;
    };
  };
};

/**
 * 공통 SelectInputField 컴포넌트
 *
 * 역할:
 * 1) FormFieldGroup 내부에 Select + Input를 가로 배치
 * 2) 각각 접근성용 숨김 label 제공
 * 3) 조회조건 영역에서 많이 사용하는 "구분 + 검색어" 형태 지원
 */
export function SelectInputField({ field, input }: SelectInputFieldProps) {
  const { select, input: inputProps } = input;

  return (
    <FormFieldGroup {...field}>
      <label htmlFor={select.id ?? select.name} className="sr-only">
        {select.label}
      </label>

      <label htmlFor={inputProps.id ?? inputProps.name} className="sr-only">
        {inputProps.label}
      </label>

      <Select
        {...select}
        code={select.valueKey}
        label={select.labelKey}
        options={select.items}
        className={clsx("w-auto", select.className)}
      />

      <Input
        {...inputProps}
        className={clsx("col-md", "me-1", inputProps.className)}
      />
    </FormFieldGroup>
  );
}

/**
 * ============================================================
 * SelectInputField 사용 방법 예시
 * ============================================================
 *
 * 1️⃣ 검색조건 기본 사용
 *
 * <SelectInputField
 *   field={{ label: "검색조건" }}
 *   input={{
 *     select: {
 *       name: "searchType",
 *       label: "검색구분",
 *       valueKey: "value",
 *       labelKey: "label",
 *       items: [
 *         { value: "title", label: "제목" },
 *         { value: "content", label: "내용" },
 *       ],
 *     },
 *     input: {
 *       name: "keyword",
 *       label: "검색어",
 *       placeholder: "검색어를 입력하세요",
 *     },
 *   }}
 * />
 *
 *
 * 2️⃣ Select 기본값 지정
 *
 * <SelectInputField
 *   field={{ label: "검색조건" }}
 *   input={{
 *     select: {
 *       name: "searchType",
 *       label: "검색구분",
 *       valueKey: "value",
 *       labelKey: "label",
 *       items: [
 *         { value: "title", label: "제목" },
 *         { value: "writer", label: "작성자" },
 *       ],
 *       defaultValue: "title",
 *     },
 *     input: {
 *       name: "keyword",
 *       label: "검색어",
 *     },
 *   }}
 * />
 *
 *
 * 3️⃣ Bootstrap grid와 함께 사용
 *
 * <div className="row">
 *   <div className="col-md-6">
 *     <SelectInputField
 *       field={{ label: "검색조건" }}
 *       input={{
 *         select: {
 *           name: "searchType",
 *           label: "검색구분",
 *           valueKey: "value",
 *           labelKey: "label",
 *           items: [
 *             { value: "title", label: "제목" },
 *             { value: "content", label: "내용" },
 *           ],
 *         },
 *         input: {
 *           name: "keyword",
 *           label: "검색어",
 *         },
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
 * 1) FormFieldGroup + Select + Input 조합을 자주 쓰기 때문에 만든 편의 컴포넌트
 *
 * 2) Select와 Input 각각에 접근성용 숨김 label을 연결한다
 *
 * 3) Select는 items + valueKey + labelKey를 이용해 options로 변환한다
 *
 * 4) Bootstrap 5 기준으로 mr-1 대신 me-1 사용
 *
 * 5) 조회조건 영역의 "구분 + 검색어" 형태를 통일해서 사용할 수 있다
 */