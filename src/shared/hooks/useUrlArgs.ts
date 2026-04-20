import { useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';

type UseUrlArgsOptions<TSegmentNames extends readonly string[]> = {
  /**
   * `*`(splat) 경로를 세그먼트로 쪼갠 뒤, 이 이름 배열 순서대로 `urlArgs`에 매핑합니다.
   *
   * 예)
   * - URL: `/sample/edit/TEST/ABC`
   * - segmentNames: `['TEST_CODE', 'ANOTHER_CODE']`
   * - segmentArgs: `{ TEST_CODE: 'TEST', ANOTHER_CODE: 'ABC' }`
   */
  segmentNames?: TSegmentNames;
  /**
   * splat 파라미터 키.
   * react-router v6에서 `.../*` 라우트로 받는 값은 기본적으로 `'*'` 키에 들어옵니다.
   */
  splatKey?: string;
  /**
   * `useParams()`로 잡히는 route params를 `urlArgs`에 병합할지 여부.
   *
   * - 기본값: true
   * - splatKey(`*`)는 별도 처리하므로 routeParams에서는 제외합니다.
   * - 값이 string | undefined로 들어올 수 있어, undefined는 제거하고 string으로 정규화합니다.
   */
  includeRouteParams?: boolean;
  /**
   * query string(`useSearchParams`)를 `urlArgs`에 병합할지 여부.
   *
   * - 기본값: true
   * - 동일 키가 여러 번 오는 경우, URLSearchParams 규칙에 따라 마지막 값이 남습니다.
   */
  includeQuery?: boolean;
};

export const useUrlArgs = <TSegmentNames extends readonly string[] = readonly string[]>(
  options: UseUrlArgsOptions<TSegmentNames> = {}
) => {
  const {
    segmentNames,
    splatKey = '*',
    includeRouteParams = true,
    includeQuery = true,
  } = options;

  // react-router가 파싱한 route params
  const params = useParams();
  // query string. (변경 시 컴포넌트 리렌더링)
  const [searchParams] = useSearchParams();

  // `.../*` 라우트에서 `*`에 해당하는 나머지 경로. 없는 경우 빈 문자열로 통일.
  const splat = (params?.[splatKey] ?? '') as string;

  // splat을 `/` 기준으로 쪼갠 세그먼트 배열. ('' 제거)
  const pathSegments = useMemo(() => splat.split('/').filter(Boolean), [splat]);

  const routeParams = useMemo(() => {
    if (!includeRouteParams) return {};
    const result: Record<string, string> = {};
    Object.entries(params ?? {}).forEach(([k, v]) => {
      if (k === splatKey) return;
      if (v === undefined) return;
      result[k] = String(v);
    });
    return result;
  }, [includeRouteParams, params, splatKey]);

  const segmentArgs = useMemo(() => {
    if (!segmentNames || segmentNames.length === 0) return {};
    const result: Record<string, string> = {};
    segmentNames.forEach((name, i) => {
      result[String(name)] = pathSegments[i] ?? '';
    });
    return result;
  }, [pathSegments, segmentNames]);

  const query = useMemo(() => {
    if (!includeQuery) return {};
    const result: Record<string, string> = {};
    searchParams.forEach((value, key) => {
      result[key] = value;
    });
    return result;
  }, [includeQuery, searchParams]);

  /**
   * URL에서 온 인자들을 최종 병합한 결과.
   *
   * 병합 우선순위(오른쪽이 덮어씀):
   * - routeParams (예: /user/:id)
   * - segmentArgs (예: /edit/* 의 세그먼트 이름 매핑)
   * - query (예: ?id=... → 최종적으로 query가 같은 키를 덮어씀)
   *
   * 이 규칙은 "query가 가장 구체적으로 override 한다"는 관점으로 정했습니다.
   * (프로젝트에서 다른 우선순위가 필요하면 여기만 바꾸면 전체 화면에 일괄 반영됩니다.)
   */
  const urlArgs = useMemo(
    () => ({ ...routeParams, ...segmentArgs, ...query }),
    [routeParams, segmentArgs, query]
  );

  return { urlArgs, routeParams, pathSegments, query, splat };
};

