import { Link } from "react-router-dom";
import { Button } from "@shared/ui/Button";

/**
 * PageTitleBarAction
 *
 * PageTitleBar 오른쪽 버튼(actions)의 타입 정의
 */
export type PageTitleBarAction = {
  key?: string;
  label: string;

  /** 버튼 클릭 이벤트 */
  onClick?: () => void;

  /** 내부 페이지 이동 (react-router) */
  to?: string;

  /** 레거시 버튼 스타일 */
  variant?: "type" | "type02";

  /** 버튼 사이즈 */
  size?: "small";

  /** 비활성화 여부 */
  disabled?: boolean;
};

/**
 * PageTitleBarProps
 */
type PageTitleBarProps = {
  /** 좌측 제목 */
  title: string;

  /** 우측 버튼 목록 */
  actions?: PageTitleBarAction[];
};

/**
 * PageTitleBar
 *
 * 레거시 top-fix-title 구조를 유지하는 공통 페이지 타이틀 컴포넌트
 *
 * 구조
 * top-fix-title
 *   ├ fix-title
 *   └ fixed-btnGroup
 *        └ ul > li > Button
 */
export default function PageTitleBar({
  title,
  actions = [],
}: PageTitleBarProps) {
  return (
    <div className="top-fix-title">
      <h3 className="fix-title">{title}</h3>

      <div className="fixed-btnGroup">
        <ul>
          {actions.map((a, idx) => (
            <li key={a.key ?? `${a.label}-${idx}`}>
              {a.to ? (
                /**
                 * 내부 페이지 이동 버튼
                 *
                 * Button 컴포넌트를 Link 기반으로 렌더링
                 */
                <Button
                  as={Link}
                  to={a.to}
                  variant={a.variant}
                  size={a.size}
                  disabled={a.disabled}
                >
                  {a.label}
                </Button>
              ) : (
                /**
                 * 일반 버튼
                 */
                <Button
                  onClick={a.onClick}
                  variant={a.variant}
                  size={a.size}
                  disabled={a.disabled}
                >
                  {a.label}
                </Button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * ===============================
 * 개발자 인수인계 설명
 * ===============================
 *
 * 1️레거시 DOM 구조 유지
 *
 * 기존 CSS가
 * top-fix-title
 * fixed-btnGroup
 * ul > li
 * 구조에 의존하고 있기 때문에
 * DOM 구조는 변경하지 않는다.
 *
 *
 * 2️actions 데이터 기반 버튼 구성
 *
 * 페이지에서 직접 버튼을 작성하지 않고
 * actions 배열로 정의한다.
 *
 * 예)
 *
 * const actions = [
 *   { label: "조회", onClick: fn },
 *   { label: "목록", variant: "type" },
 * ]
 *
 *
 * 3️내부 페이지 이동
 *
 * to 값이 존재하면
 *
 * <Button as={Link} />
 *
 * 형태로 렌더링되어
 * SPA 라우팅으로 이동한다.
 *
 *
 * 4️일반 버튼
 *
 * to 값이 없으면
 *
 * <Button onClick />
 *
 * 형태로 렌더링된다.
 */