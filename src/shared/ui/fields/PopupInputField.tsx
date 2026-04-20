import { useEffect, useState } from "react";

import { FormField } from "./FormField";
import type { FormFieldProps } from "./FormField";
import { Input } from "../inputs";
import type { InputProps } from "../inputs/Input";

type PopupResult = unknown;

type PopupInputFieldProps = {
  /**
   * 필드 영역 props
   */
  field: Omit<FormFieldProps, "labelFor" | "children">;

  /**
   * 실제 Input props + 팝업 관련 옵션
   */
  input: InputProps & {
    /**
     * 초기 표시값
     */
    defaultValue?: string;

    /**
     * 팝업 열기 함수
     *
     * 개발자 쪽에서 실제 팝업 로직 연결
     */
    openPopup?: () => PopupResult | Promise<PopupResult>;

    /**
     * 팝업 결과에서 input에 보여줄 문자열을 추출하는 함수
     */
    valueSelector?: (result: PopupResult) => string;

    /**
     * 팝업 선택 완료 후 콜백
     */
    callback?: (result: PopupResult) => void;

    /**
     * 값 삭제 시 콜백
     */
    onClear?: () => void;
  };

  /**
   * true이면
   * - field.required
   * - input.required
   * 를 동시에 적용
   */
  required?: boolean;
};

/**
 * 팝업 결과값을 문자열로 바꾸는 기본 함수
 */
const defaultValueSelector = (result: PopupResult) => {
  if (
    typeof result === "string" ||
    typeof result === "number" ||
    typeof result === "boolean"
  ) {
    return String(result);
  }

  if (!result || typeof result !== "object") {
    return "";
  }

  const record = result as Record<string, unknown>;
  const candidate = record.value ?? record.label ?? record.name ?? record.text;

  return candidate === undefined || candidate === null ? "" : String(candidate);
};

/**
 * 공통 PopupInputField 컴포넌트
 *
 * 역할:
 * 1) FormField 내부에 Input + 팝업 버튼 조합 배치
 * 2) 팝업 결과를 문자열로 변환해 input에 표시
 * 3) 개발자 쪽 실제 팝업 로직 연결을 위한 UI 컴포넌트
 */
export function PopupInputField({
  field,
  input,
  required,
}: PopupInputFieldProps) {
  const resolvedField = required ? { ...field, required: true } : field;
  const resolvedInput = required ? { ...input, required: true } : input;

  const {
    defaultValue,
    openPopup,
    valueSelector,
    callback,
    onClear,
    ...inputProps
  } = resolvedInput;

  const [displayValue, setDisplayValue] = useState(String(defaultValue ?? ""));

  useEffect(() => {
    setDisplayValue(String(defaultValue ?? ""));
  }, [defaultValue]);

  const handleOpenPopupClick = async () => {
    if (typeof openPopup !== "function") {
      return;
    }

    const result = await openPopup();

    if (result === undefined || result === null) {
      return;
    }

    const nextValue =
      typeof valueSelector === "function"
        ? valueSelector(result)
        : defaultValueSelector(result);

    setDisplayValue(nextValue);

    if (typeof callback === "function") {
      callback(result);
    }
  };

  const handleClearClick = () => {
    setDisplayValue("");

    if (typeof onClear === "function") {
      onClear();
    }
  };

  const labelFor = inputProps.id ?? inputProps.name;

  return (
    <FormField labelFor={labelFor} {...resolvedField}>
      <div className="input-group input-group-sm">
        <Input
          {...inputProps}
          readOnly
          value={displayValue}
          placeholder=""
        />

        <button
          type="button"
          className="btn btn-outline-secondary btn-icon"
          onClick={handleOpenPopupClick}
          aria-label="팝업 열기"
          title="팝업 열기"
        >
          <i className="fa fa-search" />
        </button>

        <button
          type="button"
          className="btn btn-outline-secondary btn-icon"
          onClick={handleClearClick}
          aria-label="값 지우기"
          title="값 지우기"
        >
          <i className="fa fa-trash-o"></i>
        </button>
      </div>
    </FormField>
  );
}

/**
 * ============================================================
 * PopupInputField 사용 방법 예시
 * ============================================================
 *
 * 1️⃣ 기본 사용
 *
 * <PopupInputField
 *   field={{ label: "담당자" }}
 *   input={{
 *     name: "managerName",
 *     openPopup: async () => {
 *       return { name: "홍길동" };
 *     },
 *   }}
 * />
 *
 *
 * 2️⃣ 결과값 선택 방식 지정
 *
 * <PopupInputField
 *   field={{ label: "부서" }}
 *   input={{
 *     name: "deptName",
 *     openPopup: async () => {
 *       return { deptCd: "D01", deptNm: "개발팀" };
 *     },
 *     valueSelector: (result) => {
 *       const row = result as { deptNm?: string };
 *       return row.deptNm ?? "";
 *     },
 *   }}
 * />
 *
 *
 * 3️⃣ 선택 후 콜백 사용
 *
 * <PopupInputField
 *   field={{ label: "사용자" }}
 *   input={{
 *     name: "userName",
 *     openPopup: async () => ({ id: 1, name: "김철수" }),
 *     callback: (result) => {
 *       console.log("선택 결과:", result);
 *     },
 *   }}
 * />
 *
 *
 * 4️⃣ 초기값 사용
 *
 * <PopupInputField
 *   field={{ label: "담당자" }}
 *   input={{
 *     name: "managerName",
 *     defaultValue: "홍길동",
 *   }}
 * />
 *
 *
 * ============================================================
 * 개발자 인수인계 메모
 * ============================================================
 *
 * 1) 실제 팝업 오픈 로직은 개발자 쪽에서 openPopup으로 연결한다.
 *
 * 2) 팝업 결과는 valueSelector로 문자열 추출 가능하며,
 *    없으면 defaultValueSelector를 사용한다.
 *
 * 3) Input은 readOnly이며 사용자가 직접 입력하지 않고
 *    팝업 선택 결과를 표시하는 용도다.
 *
 * 4) Bootstrap 5 기준으로 input-group-prepend 제거 후
 *    버튼을 input-group 내부에 직접 배치했다.
 */