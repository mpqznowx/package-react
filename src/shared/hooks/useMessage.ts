import { useTranslation, type UseTranslationOptions } from 'react-i18next';

type MessagePrimitive = string | number | boolean | null | undefined;
type MessageParamObject = Record<string, unknown>;
type MessageParams = MessagePrimitive | MessagePrimitive[] | MessageParamObject;
type InterpolationParams = Record<string, unknown> | undefined;

const toInterpolationParams = (params?: MessageParams): InterpolationParams => {
  if (params === undefined || params === null) return undefined;

  if (Array.isArray(params)) {
    return params.reduce<Record<string, unknown>>((acc, value, index) => {
      acc[`p${index}`] = value;
      return acc;
    }, {});
  }

  if (typeof params !== 'object') {
    return { p0: params };
  }

  const paramsObject = params as MessageParamObject;
  const entries = Object.entries(paramsObject);
  if (entries.length === 0) return paramsObject;

  const hasPKey = entries.some(([key]) => key.startsWith('p'));
  if (hasPKey) return paramsObject;

  const hasNumericKey = entries.some(([key]) => /^\d+$/.test(key));
  if (!hasNumericKey) return paramsObject;

  return entries.reduce<Record<string, unknown>>((acc, [key, value]) => {
    acc[`p${key}`] = value;
    return acc;
  }, {});
};

/**
 * Usage:
 * Message: "MSG_REQUIRE": "{{p0}} is required."
 *
 * const { term } = useMessage();
 * term("MSG_REQUIRE", ["Name"]);       // maps to {{p0}}
 * term("MSG_REQUIRE", { p0: "Name" }); // same
 * term("MSG_REQUIRE", { 0: "Name" });  // numeric key -> p0
 */
export const useMessage = (
  namespace?: string | readonly string[],
  options?: UseTranslationOptions<string>
) => {
  const { t, i18n } = useTranslation(namespace, options);

  const term = (code: string | number, params?: MessageParams, defaultValue?: string) => {
    const interpolationParams = toInterpolationParams(params);
    const messageCode = String(code);

    if (defaultValue !== undefined) {
      return String(t(messageCode, { ...(interpolationParams || {}), defaultValue }));
    }
    return String(t(messageCode, interpolationParams));
  };

  /**
   * t : 기본 번역
   * i18n : 언어 변경 시 필요
   * msg : 규칙을 적용한 번역
   */
  return { t, i18n, term };
};
