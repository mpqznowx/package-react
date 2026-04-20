import { Radio } from "../inputs/Radio";
import type { RadioProps } from "../inputs/Radio";

/**
 * 비교를 위해 어떤 값이 와도 문자열로 정규화
 */
const normalizeCode = (value: unknown) => String(value ?? "");

/**
 * 라디오 그룹 원본 아이템 타입
 */
type RadioGroupItem = Record<string, any>;

export type RadioGroupProps = Omit<
  RadioProps,
  "name" | "value" | "label" | "defaultChecked"
> & {
  /**
   * 라디오 목록 데이터
   */
  items: RadioGroupItem[];

  /**
   * radio 공통 name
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
   * 기본 선택값
   */
  defaultChecked?: string | number;
};

/**
 * 공통 RadioGroup 컴포넌트
 *
 * 역할:
 * 1) items 배열 기준으로 Radio 여러 개 렌더링
 * 2) defaultChecked와 같은 항목은 기본 선택
 * 3) FormFieldGroup 없이 라디오 목록만 필요할 때 사용
 */
export function RadioGroup({
  items,
  name,
  code,
  label,
  defaultChecked,
  ...rest
}: RadioGroupProps) {
  const isDefaultChecked = (checkCode: unknown) =>
    normalizeCode(defaultChecked) === normalizeCode(checkCode);

  return (
    <>
      {items.map((item) => (
        <Radio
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
 * RadioGroup 사용 방법 예시
 * ============================================================
 *
 * 1️⃣ 기본 사용
 *
 * <RadioGroup
 *   name="status"
 *   code="code"
 *   label="codeNm"
 *   items={[
 *     { code: "Y", codeNm: "사용" },
 *     { code: "N", codeNm: "미사용" },
 *   ]}
 * />
 *
 *
 * 2️⃣ 기본 선택값 지정
 *
 * <RadioGroup
 *   name="status"
 *   code="code"
 *   label="codeNm"
 *   defaultChecked="Y"
 *   items={[
 *     { code: "Y", codeNm: "사용" },
 *     { code: "N", codeNm: "미사용" },
 *   ]}
 * />
 *
 *
 * 3️⃣ disabled 사용
 *
 * <RadioGroup
 *   name="status"
 *   code="code"
 *   label="codeNm"
 *   disabled
 *   items={[
 *     { code: "Y", codeNm: "사용" },
 *     { code: "N", codeNm: "미사용" },
 *   ]}
 * />
 *
 *
 * ============================================================
 * 개발자 인수인계 메모
 * ============================================================
 *
 * 1) items 배열을 순회하며 Radio를 여러 개 렌더링하는 단순 그룹 컴포넌트다.
 *
 * 2) FormFieldGroup까지 포함하지 않으므로,
 *    label 영역이 이미 있는 화면이나 별도 wrapper 안에서 사용한다.
 *
 * 3) defaultChecked 값과 같은 항목만 기본 선택 상태로 렌더링한다.
 *
 * 4) 화면에서 단순 반복 렌더링 대신 RadioGroup으로 통일 가능하다.
 */