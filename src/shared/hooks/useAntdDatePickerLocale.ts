import { useEffect } from 'react';
import dayjs from 'dayjs';
import 'dayjs/locale/ko';
import { useTranslation } from 'react-i18next';
import enUS from 'antd/es/date-picker/locale/en_US';
import koKR from 'antd/es/date-picker/locale/ko_KR';

const DATE_PICKER_LOCALES = {
  en: enUS,
  ko: koKR,
} as const;

const normalizeLanguage = (language?: string) => {
  if (!language) return 'en';
  return language.toLowerCase().split(/[-_]/)[0];
};

export function useAntdDatePickerLocale() {
  const { i18n } = useTranslation();
  const language = normalizeLanguage(i18n.resolvedLanguage || i18n.language);
  const resolvedLanguage = language in DATE_PICKER_LOCALES ? language : 'en';

  useEffect(() => {
    dayjs.locale(resolvedLanguage);
  }, [resolvedLanguage]);

  return DATE_PICKER_LOCALES[resolvedLanguage];
}
