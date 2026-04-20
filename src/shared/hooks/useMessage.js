import { useTranslation } from 'react-i18next';

const toInterpolationParams = (params) => {
  if (params === undefined || params === null) return undefined;

  if (Array.isArray(params)) {
    return params.reduce((acc, value, index) => {
      acc[`p${index}`] = value;
      return acc;
    }, {});
  }

  if (typeof params !== 'object') {
    return { p0: params };
  }

  const entries = Object.entries(params);
  if (entries.length === 0) return params;

  const hasPKey = entries.some(([key]) => key.startsWith('p'));
  if (hasPKey) return params;

  const hasNumericKey = entries.some(([key]) => /^\d+$/.test(key));
  if (!hasNumericKey) return params;

  return entries.reduce((acc, [key, value]) => {
    acc[`p${key}`] = value;
    return acc;
  }, {});
};

/**
 * Usage:
 * Message: "MSG_REQUIRE": "{{p0}} is required."
 *
 * const { msg } = useMessage();
 * msg("MSG_REQUIRE", ["Name"]);       // maps to {{p0}}
 * msg("MSG_REQUIRE", { p0: "Name" }); // same
 * msg("MSG_REQUIRE", { 0: "Name" });  // numeric key -> p0
 */
export const useMessage = (namespace, options) => {
  const { t, i18n } = useTranslation(namespace, options);

  const msg = (code, params, defaultValue) => {
    const interpolationParams = toInterpolationParams(params);
    if (defaultValue !== undefined) {
      return String(t(code, { ...(interpolationParams || {}), defaultValue }));
    }
    return String(t(code, interpolationParams));
  };

  /**
   * t : 기본 번역
   * i18n : 언어 변경 시 필요
   * msg : 규칙을 적용한 번역
   */
  return { t, i18n, msg };
};
