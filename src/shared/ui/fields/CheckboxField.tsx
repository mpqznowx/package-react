import { useEffect, useMemo, useState } from "react";
import type { ChangeEvent } from "react";
import { useSelectAllCheckbox } from "@shared/hooks/useSelectAllCheckbox";

import { Checkbox } from "../inputs";
import { FormFieldGroup } from "./FormFieldGroup";

import type { CheckboxProps } from "../inputs/Checkbox";
import type { FormFieldProps } from "./FormField";

/**
 * 어떤 값이 와도 비교를 위해 문자열 코드로 정규화
 */
const normalizeCode = (value: unknown) => String(value ?? "");

/**
 * CheckboxField 전용 input 타입
 *
 * items 목록을 돌면서 Checkbox 여러 개를 자동 생성한다.
 */
type CheckboxFieldInputProps = Omit<
  CheckboxProps,
  "label" | "defaultChecked" | "onChange"
> & {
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
   * 체크박스 목록 원본 데이터
   */
  items: Record<string, any>[];

  /**
   * 초기 선택값 목록
   */
  defaultChecked?: any[];

  /**
   * 전체선택 항목 사용 여부
   *
   * true이면 selectAllCode="" 기준으로 전체선택 로직 사용
   */
  allCheck?: boolean;

  /**
   * 변경 이벤트
   *
   * e: 원래 change 이벤트
   * value: 현재 선택된 value 목록
   */
  onChange?: (e: ChangeEvent<HTMLInputElement>, value: string[]) => void;
};

type CheckboxFieldProps = {
  /**
   * 필드 그룹 영역 props
   */
  field: Omit<FormFieldProps, "labelFor" | "children">;

  /**
   * 실제 Checkbox 그룹 props
   */
  input: CheckboxFieldInputProps;

  /**
   * true이면
   * - field.required
   * - input.required
   * 를 동시에 적용
   */
  required?: boolean;
};

/**
 * 공통 CheckboxField 컴포넌트
 *
 * 역할:
 * 1) FormFieldGroup 내부에 Checkbox 목록 자동 배치
 * 2) items 배열 기준으로 Checkbox 여러 개 생성
 * 3) 선택값을 내부 state로 관리
 * 4) 전체선택(allCheck) 로직 지원
 */
export function CheckboxField({ field, input, required }: CheckboxFieldProps) {
  const resolvedField = required ? { ...field, required: true } : field;
  const resolvedInput = required ? { ...input, required: true } : input;

  /**
   * defaultChecked는 내부 state 초기화에만 사용하므로 분리
   */
  const { defaultChecked, ...resolvedInputBase } = resolvedInput;

  /**
   * items에서 valueKey에 해당하는 전체 코드 목록 추출
   *
   * 예)
   * items = [{ code: "A" }, { code: "B" }]
   * valueKey = "code"
   *
   * => ["A", "B"]
   */
  const itemCodes = useMemo(
    () => resolvedInput.items.map((item) => normalizeCode(item[resolvedInput.valueKey])),
    [resolvedInput.items, resolvedInput.valueKey]
  );

  /**
   * 전체선택 지원 훅
   */
  const { sanitizeSelectedCodes, getNextSelectedCodes } = useSelectAllCheckbox({
    allCodes: itemCodes,
    selectAllCode: resolvedInput.allCheck ? "" : undefined,
    fallbackEmptySelectAll: false,
  });

  /**
   * 내부 선택값 상태
   *
   * defaultChecked를 문자열 배열로 정규화해서 초기화
   */
  const [selectedCodes, setSelectedCodes] = useState<string[]>(() =>
    sanitizeSelectedCodes((defaultChecked ?? []).map((value) => normalizeCode(value)))
  );

  /**
   * items 변경 등으로 전체 코드 목록이 바뀌면
   * 현재 선택 상태를 다시 정리
   */
  useEffect(() => {
    setSelectedCodes((prev) => sanitizeSelectedCodes(prev));
  }, [sanitizeSelectedCodes]);

  /**
   * 특정 체크박스 value가 현재 선택된 상태인지 확인
   */
  const isChecked = (checkCode: unknown) =>
    selectedCodes.includes(normalizeCode(checkCode));

  /**
   * 체크 변경 처리
   *
   * 1) 다음 선택 목록 계산
   * 2) 내부 상태 업데이트
   * 3) 부모 onChange 있으면 선택값 배열까지 같이 전달
   */
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const nextCodes = getNextSelectedCodes({
      selectedCodes,
      changedCode: e.target.value,
      checked: e.target.checked,
    });

    setSelectedCodes(nextCodes);

    if (typeof resolvedInput.onChange === "function") {
      resolvedInput.onChange(e, nextCodes);
    }
  };

  return (
    <FormFieldGroup {...resolvedField}>
      {resolvedInput.items.map((item) => (
        <Checkbox
          {...resolvedInputBase}
          key={String(item[resolvedInput.valueKey])}
          value={item[resolvedInput.valueKey]}
          label={item[resolvedInput.labelKey]}
          checked={isChecked(item[resolvedInput.valueKey])}
          onChange={handleChange}
        />
      ))}
    </FormFieldGroup>
  );
}

/**
 * ============================================================
 * CheckboxField 사용 방법 예시
 * ============================================================
 *
 * 1️⃣ 기본 사용
 *
 * <CheckboxField
 *   field={{ label: "구분" }}
 *   input={{
 *     name: "type",
 *     valueKey: "code",
 *     labelKey: "codeNm",
 *     items: [
 *       { code: "A", codeNm: "환경" },
 *       { code: "B", codeNm: "안전" },
 *       { code: "C", codeNm: "보건" },
 *     ],
 *   }}
 * />
 *
 *
 * 2️⃣ 기본 선택값 지정
 *
 * <CheckboxField
 *   field={{ label: "구분" }}
 *   input={{
 *     name: "type",
 *     valueKey: "code",
 *     labelKey: "codeNm",
 *     items: [
 *       { code: "A", codeNm: "환경" },
 *       { code: "B", codeNm: "안전" },
 *       { code: "C", codeNm: "보건" },
 *     ],
 *     defaultChecked: ["A", "C"],
 *   }}
 * />
 *
 *
 * 3️⃣ 전체선택 사용
 *
 * <CheckboxField
 *   field={{ label: "구분" }}
 *   input={{
 *     name: "type",
 *     valueKey: "code",
 *     labelKey: "codeNm",
 *     allCheck: true,
 *     items: [
 *       { code: "", codeNm: "전체" },
 *       { code: "A", codeNm: "환경" },
 *       { code: "B", codeNm: "안전" },
 *       { code: "C", codeNm: "보건" },
 *     ],
 *   }}
 * />
 *
 *
 * 4️⃣ 변경값 받기
 *
 * <CheckboxField
 *   field={{ label: "구분" }}
 *   input={{
 *     name: "type",
 *     valueKey: "code",
 *     labelKey: "codeNm",
 *     items: [
 *       { code: "A", codeNm: "환경" },
 *       { code: "B", codeNm: "안전" },
 *     ],
 *     onChange: (_e, value) => {
 *       console.log("선택된 값:", value);
 *     },
 *   }}
 * />
 *
 *
 * 5️⃣ 필수값 사용
 *
 * <CheckboxField
 *   field={{ label: "구분" }}
 *   input={{
 *     name: "type",
 *     valueKey: "code",
 *     labelKey: "codeNm",
 *     items: [
 *       { code: "A", codeNm: "환경" },
 *       { code: "B", codeNm: "안전" },
 *     ],
 *   }}
 *   required
 * />
 *
 *
 * ============================================================
 * 개발자 인수인계 메모
 * ============================================================
 *
 * 1) FormFieldGroup + Checkbox 목록 조합을 자주 쓰기 때문에 만든 편의 컴포넌트
 *
 * 2) items 배열과 valueKey / labelKey를 이용해 Checkbox 여러 개를 자동 생성한다
 *
 * 3) 선택값은 내부에서 문자열 배열(selectedCodes)로 관리한다
 *
 * 4) allCheck=true 이면 useSelectAllCheckbox 훅을 통해 전체선택 로직을 처리한다
 *
 * 5) onChange는 원래 이벤트와 함께 현재 선택값 배열도 전달한다
 *
 * 6) 화면에서는 Checkbox를 직접 반복 렌더링하기보다 CheckboxField를 우선 사용하는 방식으로 통일 가능하다
 */