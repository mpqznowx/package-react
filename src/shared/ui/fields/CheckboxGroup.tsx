import { Checkbox } from "../inputs/Checkbox";
import type { CheckboxProps } from "../inputs/Checkbox";

/**
 * 비교를 위해 어떤 값이 와도 문자열로 정규화
 */
const normalizeCode = (value: unknown) => String(value ?? "");

/**
 * 체크박스 그룹 원본 아이템 타입
 */
type CheckboxGroupItem = Record<string, any>;

export type CheckboxGroupProps = Omit<
  CheckboxProps,
  "name" | "value" | "label" | "defaultChecked"
> & {
  /**
   * 체크박스 목록 데이터
   */
  items: CheckboxGroupItem[];

  /**
   * checkbox 공통 name
   */
  name: string;

  /**
   * value로 사용할 key
   *
   * 예) "code"
   */
  code: string;

  /**
   * label로 사용할 key
   *
   * 예) "codeNm"
   */
  label: string;

  /**
   * 기본 선택값 목록
   */
  defaultChecked?: Array<string | number>;
};

/**
 * 공통 CheckboxGroup 컴포넌트
 *
 * 역할:
 * 1) items 배열 기준으로 Checkbox 여러 개 렌더링
 * 2) defaultChecked 목록에 포함된 항목은 기본 체크
 * 3) FormFieldGroup 없이 체크박스 목록만 필요할 때 사용
 */
export function CheckboxGroup({
  items,
  name,
  code,
  label,
  defaultChecked,
  ...rest
}: CheckboxGroupProps) {
  const isDefaultChecked = (checkCode: unknown) =>
    (defaultChecked ?? []).map(normalizeCode).includes(normalizeCode(checkCode));

  return (
    <>
      {items.map((item) => (
        <Checkbox
          key={String(item[code])}
          name={name}
          value={item[code]}
          label={item[label]}
          defaultChecked={isDefaultChecked(item[code])}
          {...rest}
        />
      ))}
    </>
  );
}

/**
 * ============================================================
 * CheckboxGroup 사용 방법 예시
 * ============================================================
 *
 * 1️⃣ 기본 사용
 *
 * <CheckboxGroup
 *   name="category"
 *   code="code"
 *   label="codeNm"
 *   items={[
 *     { code: "A", codeNm: "환경" },
 *     { code: "B", codeNm: "안전" },
 *     { code: "C", codeNm: "보건" },
 *   ]}
 * />
 *
 *
 * 2️⃣ 기본 선택값 지정
 *
 * <CheckboxGroup
 *   name="category"
 *   code="code"
 *   label="codeNm"
 *   defaultChecked={["A", "C"]}
 *   items={[
 *     { code: "A", codeNm: "환경" },
 *     { code: "B", codeNm: "안전" },
 *     { code: "C", codeNm: "보건" },
 *   ]}
 * />
 *
 *
 * 3️⃣ disabled 사용
 *
 * <CheckboxGroup
 *   name="category"
 *   code="code"
 *   label="codeNm"
 *   disabled
 *   items={[
 *     { code: "A", codeNm: "환경" },
 *     { code: "B", codeNm: "안전" },
 *   ]}
 * />
 *
 *
 * ============================================================
 * 개발자 인수인계 메모
 * ============================================================
 *
 * 1) items 배열을 순회하며 Checkbox를 여러 개 렌더링하는 단순 그룹 컴포넌트다.
 *
 * 2) FormFieldGroup까지 포함하지 않으므로,
 *    label 영역이 이미 있는 화면이나 별도 wrapper 안에서 사용한다.
 *
 * 3) defaultChecked 배열에 포함된 값은 기본 체크 상태로 렌더링한다.
 *
 * 4) 화면에서 단순 반복 렌더링 대신 CheckboxGroup으로 통일 가능하다.
 */