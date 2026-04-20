import { Children, isValidElement, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { Select as AntdSelect } from "antd";
import clsx from "clsx";
import type { SelectChangeEvent, SelectProps } from "@shared/types";

/**
 * 내부에서 사용할 원시 value 타입
 */
type RawValue = string | number;

/**
 * 단일 / 다중 선택 모두 대응하기 위한 value 타입
 */
type SelectValue = RawValue | RawValue[] | undefined;

/**
 * Antd Select options 형태로 변환하기 위한 내부 옵션 타입
 */
type MappedOption = {
  key?: string;
  value?: RawValue;
  label?: ReactNode;
  disabled?: boolean;
  title?: string;
  raw?: Record<string, any>;
};

/**
 * selType에 따른 기본 라벨
 *
 * 현재는 실제 삽입 로직은 사용하지 않고, 필요 시 확장 가능하도록 남겨둔다.
 */
const SEL_TYPE_LABELS: Record<string, string> = {
  A: "전체",
  S: "선택",
};

/**
 * 어떤 타입이 들어오든 string | number 형태로 정규화
 */
const toRawValue = (value: unknown): RawValue => {
  if (typeof value === "number" || typeof value === "string") {
    return value;
  }

  if (value == null) {
    return "";
  }

  return String(value);
};

/**
 * 외부에서 전달된 value / defaultValue를
 * Select 내부에서 사용할 수 있는 형태로 정규화
 */
const normalizeValue = (
  value: SelectProps["value"] | SelectProps["defaultValue"],
): SelectValue => {
  if (Array.isArray(value)) {
    return value.map((item) => toRawValue(item));
  }

  if (value == null) {
    return undefined;
  }

  return toRawValue(value);
};

/**
 * options 배열(객체 배열)을 Antd Select options 형태로 변환
 *
 * 예)
 * [
 *   { value: "Y", label: "사용" }
 * ]
 *
 * 또는
 * [
 *   { code: "Y", codeNm: "사용" }
 * ]
 * + code="code"
 * + label="codeNm"
 */
const buildOptionsFromRecords = (
  options: Record<string, any>[],
  code?: string,
  label?: string,
  selType?: string,
): MappedOption[] => {
  const mappedOptions: MappedOption[] = options.map((option, index) => {
    const rawValue = code ? option?.[code] : option?.value;
    const rawLabel = label ? option?.[label] : (option?.label ?? rawValue);
    const value = toRawValue(rawValue);

    return {
      key: String(option?.key ?? value ?? index),
      value,
      label: rawLabel ?? "",
      disabled: Boolean(option?.disabled),
      title: typeof option?.title === "string" ? option.title : undefined,
      raw: option,
    };
  });

  /**
   * 필요 시 "전체", "선택" placeholder option을 추가할 수 있는 확장 포인트
   *
   * 예)
   * const placeholderLabel = selType ? SEL_TYPE_LABELS[selType] : undefined;
   * if (placeholderLabel) {
   *   mappedOptions.unshift({
   *     key: `${selType}-placeholder`,
   *     value: "",
   *     label: placeholderLabel,
   *     raw: { value: "", label: placeholderLabel },
   *   });
   * }
   */
  void selType;
  void SEL_TYPE_LABELS;

  return mappedOptions;
};

/**
 * children 안에 <option> 태그가 직접 들어온 경우 읽어서 options로 변환
 *
 * 예)
 * <Select name="status">
 *   <option value="Y">사용</option>
 *   <option value="N">미사용</option>
 * </Select>
 */
const readOptionChildren = (
  nodes: ReactNode,
): { hasNativeOptions: boolean; options: MappedOption[] } => {
  const childOptions: MappedOption[] = [];
  let hasNativeOptions = false;

  Children.forEach(nodes, (child, index) => {
    if (!isValidElement(child)) {
      return;
    }

    if (child.type === "option") {
      const props = child.props as {
        children?: ReactNode;
        disabled?: boolean;
        title?: string;
        value?: unknown;
      };

      hasNativeOptions = true;

      childOptions.push({
        key: String(props.value ?? index),
        value: toRawValue(props.value),
        label: props.children ?? "",
        disabled: Boolean(props.disabled),
        title: props.title,
        raw: props as Record<string, any>,
      });
    }
  });

  return { hasNativeOptions, options: childOptions };
};

/**
 * 기본값이 없을 때 첫 번째 활성 옵션의 value를 가져옴
 */
const getFirstOptionValue = (options: MappedOption[]): RawValue | undefined => {
  const firstEnabled = options.find((option) => option.disabled !== true);

  return typeof firstEnabled?.value === "number" ||
    typeof firstEnabled?.value === "string"
    ? firstEnabled.value
    : undefined;
};

/**
 * Antd Select의 onChange 결과를
 * 기존 input/select change 이벤트처럼 흉내낸 synthetic event로 변환
 *
 * 이렇게 하면 네 기존 폼 처리 방식과 맞추기 쉬움
 */
const buildSyntheticEvent = ({
  disabled,
  id,
  multiple,
  name,
  option,
  required,
  value,
}: {
  disabled?: boolean;
  id: string;
  multiple: boolean;
  name: string;
  option?: unknown;
  required?: boolean;
  value: SelectValue;
}): SelectChangeEvent => {
  const target = {
    id,
    name,
    disabled: Boolean(disabled),
    multiple,
    required: Boolean(required),
    value: Array.isArray(value) ? String(value[0] ?? "") : String(value ?? ""),
  };

  return {
    target,
    currentTarget: target,
    type: "change",
    value,
    option,
  } as SelectChangeEvent;
};

/**
 * DOM으로 넘겨도 되는 속성만 필터링
 *
 * 주로 접근성 / data attribute / form 연결용 속성
 */
const pickExtraDomProps = (props: Record<string, unknown>) =>
  Object.fromEntries(
    Object.entries(props).filter(([key]) => {
      return (
        key.startsWith("aria-") || key.startsWith("data-") || key === "form"
      );
    }),
  );

/**
 * 공통 Select 컴포넌트
 *
 * 특징:
 * 1) Ant Design Select 기반
 * 2) options 배열 방식 지원
 * 3) children <option> 방식 지원
 * 4) single / multiple 모두 지원
 * 5) hidden input으로 HTML form submit 대응
 */
export function Select({
  options = [],
  id,
  name,
  code,
  label,
  selType,
  children,
  className,
  value,
  defaultValue,
  multiple,
  allowClear,
  defaultActiveFirstOption,
  disabled,
  listHeight,
  loading,
  maxCount,
  maxTagCount,
  maxTagPlaceholder,
  notFoundContent,
  onBlur,
  onChange,
  onClear,
  onClick,
  onFocus,
  onPopupScroll,
  optionRender,
  placeholder,
  popupMatchSelectWidth,
  required,
  size,
  status,
  style,
  styles,
  suffixIcon,
  tabIndex,
  title,
  virtual,
  autoWidthByOptions = false,
  minAutoWidth = 90,
  ...rest
}: SelectProps) {
  /**
   * select id
   *
   * id가 없으면 name 사용
   */
  const selectId = id ?? name;

  /**
   * multiple일 때 Antd mode 적용
   */
  const multipleModeProps = multiple ? { mode: "multiple" as const } : {};

  /**
   * children 안의 native <option> 읽기
   */
  const childOptions = useMemo(() => readOptionChildren(children), [children]);

  /**
   * 최종 options 결정
   *
   * 우선순위:
   * 1) children <option>
   * 2) options 배열
   */
  const resolvedOptions = useMemo(() => {
    if (childOptions.hasNativeOptions) {
      return childOptions.options;
    }

    return buildOptionsFromRecords(options, code, label, selType);
  }, [childOptions, code, label, options, selType]);

  /**
   * 가장 긴 label 기준 width 계산
   */
  const calculatedAutoWidth = useMemo(() => {
    if (!autoWidthByOptions || resolvedOptions.length === 0) {
      return undefined;
    }

    const longestLabel = resolvedOptions.reduce((max, option) => {
      const current = String(option.label ?? "");
      return current.length > max.length ? current : max;
    }, "");

    return Math.max(longestLabel.length * 6 + 56, minAutoWidth);
  }, [autoWidthByOptions, minAutoWidth, resolvedOptions]);

  /**
   * controlled value 정규화
   */
  const controlledValue = normalizeValue(value);

  /**
   * default value 정규화
   */
  const normalizedDefaultValue = normalizeValue(defaultValue);

  /**
   * uncontrolled 내부 상태
   */
  const [innerValue, setInnerValue] = useState<SelectValue>(() => {
    if (controlledValue !== undefined) {
      return controlledValue;
    }

    if (normalizedDefaultValue !== undefined) {
      return normalizedDefaultValue;
    }

    if (multiple) {
      return [];
    }

    return getFirstOptionValue(resolvedOptions);
  });

  /**
   * controlled value가 바뀌면 내부 상태 동기화
   */
  useEffect(() => {
    if (controlledValue !== undefined) {
      setInnerValue(controlledValue);
    }
  }, [controlledValue]);

  /**
   * uncontrolled + 단일 선택일 때
   * 값이 비어 있으면 첫 번째 활성 옵션으로 보정
   */
  useEffect(() => {
    if (
      controlledValue !== undefined ||
      normalizedDefaultValue !== undefined ||
      multiple
    ) {
      return;
    }

    setInnerValue((currentValue) => {
      if (
        currentValue !== undefined &&
        currentValue !== null &&
        currentValue !== ""
      ) {
        return currentValue;
      }

      return getFirstOptionValue(resolvedOptions);
    });
  }, [controlledValue, multiple, normalizedDefaultValue, resolvedOptions]);

  /**
   * 최종 사용 value
   *
   * controlled 우선, 아니면 내부 상태 사용
   */
  const mergedValue =
    controlledValue !== undefined ? controlledValue : innerValue;

  /**
   * hidden input 값 배열화
   *
   * multiple이면 여러 개의 hidden input 생성
   * single이면 1개 생성
   */
  const hiddenValues = Array.isArray(mergedValue)
    ? mergedValue.map((item) => String(item))
    : [String(mergedValue ?? "")];

  /**
   * DOM으로 넘길 수 있는 추가 속성만 필터링
   */
  const extraDomProps = pickExtraDomProps(rest as Record<string, unknown>);
  const mergedStyle =
    style ??
    (autoWidthByOptions && calculatedAutoWidth
      ? { width: calculatedAutoWidth }
      : { width: "100%" });
  return (
    <>
      <AntdSelect
        id={selectId}
        className={clsx("legacy-multi-select", className)}
        style={mergedStyle}
        disabled={disabled}
        value={mergedValue}
        defaultActiveFirstOption={defaultActiveFirstOption}
        allowClear={allowClear}
        showSearch
        optionFilterProp="label"
        listHeight={listHeight}
        loading={loading}
        maxCount={maxCount}
        maxTagCount={maxTagCount}
        maxTagPlaceholder={maxTagPlaceholder}
        notFoundContent={notFoundContent}
        onBlur={onBlur}
        onClick={onClick as any}
        onFocus={onFocus}
        onClear={onClear}
        onPopupScroll={onPopupScroll}
        optionRender={optionRender}
        options={resolvedOptions}
        placeholder={placeholder}
        popupMatchSelectWidth={popupMatchSelectWidth}
        size={size}
        status={status}
        styles={styles}
        suffixIcon={suffixIcon}
        tabIndex={tabIndex}
        title={title}
        virtual={virtual}
        onChange={(nextValue, option) => {
          const normalizedNextValue = Array.isArray(nextValue)
            ? nextValue.map((item) => toRawValue(item))
            : nextValue == null
              ? undefined
              : toRawValue(nextValue);

          if (controlledValue === undefined) {
            setInnerValue(normalizedNextValue);
          }

          onChange?.(
            buildSyntheticEvent({
              disabled,
              id: selectId,
              multiple: Boolean(multiple),
              name,
              option,
              required,
              value: normalizedNextValue,
            }),
          );
        }}
        {...multipleModeProps}
        {...extraDomProps}
      />

      {hiddenValues.map((hiddenValue, index) => (
        <input
          key={`${name}-${index}-${hiddenValue}`}
          type="hidden"
          name={name}
          value={hiddenValue}
          disabled={disabled}
          required={required}
          title={title}
          {...extraDomProps}
        />
      ))}
    </>
  );
}

/**
 * ============================================================
 * Select 사용 방법 예시
 * ============================================================
 *
 * 1️⃣ 가장 기본 사용
 *
 * <Select
 *   name="status"
 *   options={[
 *     { value: "Y", label: "사용" },
 *     { value: "N", label: "미사용" },
 *   ]}
 * />
 *
 *
 * 2️⃣ code / label 키 매핑 사용
 *
 * <Select
 *   name="status"
 *   code="code"
 *   label="codeNm"
 *   options={[
 *     { code: "Y", codeNm: "사용" },
 *     { code: "N", codeNm: "미사용" },
 *   ]}
 * />
 *
 *
 * 3️⃣ children option 방식 사용
 *
 * <Select name="grade">
 *   <option value="1">1등급</option>
 *   <option value="2">2등급</option>
 *   <option value="3">3등급</option>
 * </Select>
 *
 *
 * 4️⃣ controlled 방식
 *
 * const [status, setStatus] = useState<string | undefined>("Y");
 *
 * <Select
 *   name="status"
 *   value={status}
 *   options={[
 *     { value: "Y", label: "사용" },
 *     { value: "N", label: "미사용" },
 *   ]}
 *   onChange={(e) => {
 *     setStatus(String(e.value ?? ""));
 *   }}
 * />
 *
 *
 * 5️⃣ multiple 사용
 *
 * const [envList, setEnvList] = useState<(string | number)[]>([]);
 *
 * <Select
 *   name="envList"
 *   multiple
 *   allowClear
 *   options={[
 *     { value: "E", label: "환경" },
 *     { value: "S", label: "안전" },
 *     { value: "H", label: "보건" },
 *   ]}
 *   value={envList}
 *   onChange={(e) => {
 *     setEnvList(Array.isArray(e.value) ? e.value : []);
 *   }}
 * />
 *
 *
 * 6️⃣ placeholder / disabled / loading
 *
 * <Select
 *   name="dept"
 *   placeholder="부서를 선택하세요"
 *   disabled={false}
 *   loading={false}
 *   options={[
 *     { value: "HR", label: "인사" },
 *     { value: "DEV", label: "개발" },
 *   ]}
 * />
 *
 *
 * 7️⃣ 조회조건 영역 예시
 *
 * <div className="row">
 *   <div className="col-md-4">
 *     <label className="form-label">지역</label>
 *     <Select
 *       name="region"
 *       placeholder="지역을 선택하세요"
 *       options={[
 *         { value: "seoul", label: "서울" },
 *         { value: "incheon", label: "인천" },
 *       ]}
 *     />
 *   </div>
 * </div>
 *
 *
 * ============================================================
 * 개발자 인수인계 메모
 * ============================================================
 *
 * 1) Ant Design Select를 공통 컴포넌트로 감싼 형태
 *
 * 2) options 배열 방식과 children <option> 방식을 모두 지원
 *
 * 3) onChange는 일반 input/select와 유사한 synthetic event 형태로 전달
 *
 * 4) hidden input을 같이 생성하여 HTML form submit 시 값 전달 가능
 *
 * 5) multiple=true 이면 mode="multiple"로 동작
 *
 * 6) 레거시 화면과 신규 React 화면을 함께 대응하기 위한 공통 Select 역할
 */
