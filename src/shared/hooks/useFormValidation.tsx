
import { UseFormReturn } from "react-hook-form";

/**
 * validation
 * - required - 해당 필드는 필수로 입력해야 합니다. { required: (true or "이 필드는 필수입니다.") }
 * - minLength: 최소 문자 길이를 지정합니다. { minLength: 3 }
 * - maxLength: 최대 문자 길이를 지정합니다. { maxLength: 12 }
 * - min: 최소값을 설정합니다. { min: 18 }
 * - max: 최대값을 설정합니다. { max: 100 }
 */
export async function validateForms(...forms: UseFormReturn<any>[]) {
  // 1. 모든 폼 검증 실행
  const results = await Promise.all(forms.map(f => f.trigger()));
  const valid = results.every(Boolean);

  // 2. 에러 객체 생성 및 title 주입
  const allErrors = forms.reduce((acc, f) => {
    // 폼 타이틀 추출 (가장 첫 번째 필드 기준 DOM 탐색)
    const fieldNames = Object.keys(f.getValues());
    const firstFieldName = fieldNames[0];
    let formTitle = "";

    if (firstFieldName) {
      const fieldEl = document.getElementsByName(firstFieldName)[0];
      const groupId = fieldEl?.closest('[data-valid-group]')?.getAttribute('data-valid-group');
      if (groupId) {
        formTitle = document.getElementById(groupId)?.textContent?.trim() || groupId;
      }
    }

    // 해당 폼의 에러들을 순회하며 title을 주입하여 합침
    const currentFormErrors = f.formState.errors;
    Object.entries(currentFormErrors).forEach(([key, error]) => {
      const field = f.control._fields?.[key]?._f as any;
      acc[key] = {
        ...error, // 기존 message, ref, type, types 유지
        maxLength: field?.maxLength,
        minLength: field?.minLength,
        min: field?.min,
        max: field?.max,
        required: field?.required,
        title: formTitle // 동일 레벨에 title 추가
      };
    });
    return acc;
  }, {} as Record<string, any>);

  return { formValid: valid, formErrors: {formErrors: allErrors} };
}

/**
 * 폼 검증 통합 함수
 * 별도의 구독 없이도 trigger() 이후의 최신 에러 상태를 반환합니다.
 */
export async function validateForms4444(...forms) {
  // 모든 폼의 trigger를 비동기로 실행
  const results = await Promise.all(forms.map(f => f.trigger()));
  const valid = results.every(Boolean);
  
  // trigger 직후 formState.errors는 최신 상태로 업데이트됨
  const errors = forms.reduce((acc, f) => ({ ...acc, ...f.formState.errors }), {});
  
  return { valid, errors };
}

export async function validateFormsold(...forms: UseFormReturn<any>[]) {
  let valid = true;
  const allErrors: Record<string, any> = {};

  for (const form of forms) {
    const formValid = await form.trigger();
    if (!formValid) valid = false;

    Object.assign(allErrors, form.formState.errors);
  }

  return { valid, errors: allErrors };
}