import { Dispatch, SetStateAction } from "react";
import { Link, useLocation } from "react-router-dom";
import Collapse from "@components/common/Collapse";
import type { OpenByDepth, SidebarMenuNode } from "./Sidebar";

/**
 * 레거시 CSS에서 depth별로 사용하는 클래스명(depth02~04)을 반환
 */
function getDepthClass(depth: number): string {
  if (depth === 1) return "depth02";
  if (depth === 2) return "depth03";
  return "depth04";
}

type MenuNodeProps = {
  node: SidebarMenuNode;
  depth: number;
  openByDepth: OpenByDepth;
  setOpenByDepth: Dispatch<SetStateAction<OpenByDepth>>;
  sidebarCollapsed?: boolean;
  onRequestExpand?: () => void;
};

export default function MenuNode({
  node,
  depth,
  openByDepth,
  setOpenByDepth,
  sidebarCollapsed = false,
  onRequestExpand,
}: MenuNodeProps) {
  const location = useLocation();

  // 자식이 있으면 branch 메뉴(펼침/접힘 대상)
  const hasChildren = !!node.children?.length;

  // 현재 depth에서 실제로 열려 있는지
  const isOpen = openByDepth?.[depth] === node.key;

  // leaf(링크 메뉴)는 URL 기준 active
  const isLeafActive = node.to ? location.pathname === node.to : false;

  // branch 메뉴는 열려 있으면 active처럼 강조
  const isBranchActive = hasChildren && isOpen;

  const childUlClass = getDepthClass(depth + 1);

  /**
   * branch 메뉴 클릭 시 토글
   *
   * 핵심:
   * - user state(prev)만 기준으로 보면,
   *   처음 로딩 시 auto open 상태를 인식 못해서 2번 클릭 문제가 생김
   * - 그래서 "실제로 현재 열려있는 값(openByDepth)"을 기준으로 판단해야 함
   */
  const onToggle = (e: React.MouseEvent<HTMLAnchorElement>): void => {
    e.preventDefault();

    const isTop = depth === 0;

    // 접힌 상태에서 1Lv 클릭 시:
    // 1) 사이드바 펼치기
    // 2) 해당 메뉴를 바로 열기
    if (isTop && sidebarCollapsed) {
      onRequestExpand?.();

      setOpenByDepth((prev) => {
        const next = { ...prev };

        next[depth] = node.key;

        // 하위 depth는 모두 닫기
        Object.keys(next).forEach((k) => {
          const d = Number(k);
          if (d > depth) delete next[d];
        });

        return next;
      });

      return;
    }

    setOpenByDepth((prev) => {
      const next = { ...prev };

      /**
       * 핵심 수정
       * 현재 실제 열림 상태를 openByDepth 기준으로 판단
       *
       * - 처음 로딩 직후:
       *   prev[depth]는 undefined
       *   openByDepth[depth]는 node.key (auto open)
       *
       *   이때 "열려있는 상태"로 인식해서 첫 클릭에 바로 null 처리해야 함
       */
      const currentOpenKey = openByDepth?.[depth];

      next[depth] = currentOpenKey === node.key ? null : node.key;

      // 현재 depth 아래는 모두 닫기
      Object.keys(next).forEach((k) => {
        const d = Number(k);
        if (d > depth) delete next[d];
      });

      return next;
    });
  };

  /**
   * branch 메뉴 렌더링
   */
  if (hasChildren) {
    const shouldShow = isOpen && !sidebarCollapsed;

    return (
      <li>
        <a
          href="#none"
          className={`arrow ${isBranchActive ? "active" : ""}`}
          aria-expanded={shouldShow ? "true" : "false"}
          onClick={onToggle}
        >
          {depth === 0 && node.icon ? <i className={node.icon} /> : null}
          <span className="menu-label">{node.label}</span>
        </a>

        <Collapse isOpen={shouldShow} duration={200}>
          <ul className={`list-unstyled ${childUlClass}`}>
            {node.children!.map((child) => (
              <MenuNode
                key={child.key}
                node={child}
                depth={depth + 1}
                openByDepth={openByDepth}
                setOpenByDepth={setOpenByDepth}
                sidebarCollapsed={sidebarCollapsed}
                onRequestExpand={onRequestExpand}
              />
            ))}
          </ul>
        </Collapse>
      </li>
    );
  }

  /**
   * leaf(링크) 메뉴 렌더링
   */
  return (
    <li>
      <Link to={node.to ?? "/"} className={isLeafActive ? "active" : ""}>
        {node.label}
      </Link>
    </li>
  );
}

/**
 * 개발자 메모
 *
 * - 처음 로딩 직후 auto open 상태와 user open 상태가 분리되어 있기 때문에,
 *   토글 판단을 prev(user state)만으로 하면 2번 클릭 문제가 생긴다.
 *
 * - 그래서 토글 판단은 항상 "실제 현재 열림 상태(openByDepth)"를 기준으로 한다.
 */