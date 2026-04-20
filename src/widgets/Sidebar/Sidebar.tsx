import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";

import MenuNode from "./MenuNode";
import {
  MENU,
  MODULE_MENUS,
  type ModuleType,
} from "./menuMock";

/**
 * Sidebar에서 사용하는 메뉴 노드 타입
 */
export type SidebarMenuNode = {
  key: string;
  label: string;
  icon?: string;
  to?: string;
  modules?: ModuleType[];
  children?: SidebarMenuNode[];
};

/**
 * depth별 열린 메뉴 상태 타입
 */
export type OpenByDepth = Record<number, string | null | undefined>;

type SidebarProps = {
  isCollapsed: boolean;
  isMobileOpen?: boolean;
  currentModule: ModuleType;
  menuData?: SidebarMenuNode[];
  onRequestExpand?: () => void;

  /**
   * 모바일 사이드바 상단 모듈 메뉴 클릭 시
   * 부모(AppLayout)에게 현재 모듈 변경 요청
   */
  onChangeModule?: (module: ModuleType) => void;
};

function isMenuVisibleByModule(
  node: SidebarMenuNode,
  currentModule: ModuleType
): boolean {
  if (!node.modules || node.modules.length === 0) return true;
  return node.modules.includes(currentModule);
}

function filterMenuByModule(
  nodes: SidebarMenuNode[],
  currentModule: ModuleType
): SidebarMenuNode[] {
  return nodes.reduce<SidebarMenuNode[]>((acc, node) => {
    const filteredChildren = node.children?.length
      ? filterMenuByModule(node.children, currentModule)
      : undefined;

    const selfVisible = isMenuVisibleByModule(node, currentModule);
    const hasVisibleChildren = !!filteredChildren?.length;

    if (!selfVisible && !hasVisibleChildren) {
      return acc;
    }

    acc.push({
      ...node,
      children: filteredChildren,
    });

    return acc;
  }, []);
}

function findKeyPathByTo(
  nodes: SidebarMenuNode[],
  pathname: string,
  trail: string[] = []
): string[] | null {
  for (const n of nodes) {
    const nextTrail = [...trail, n.key];

    if (n.to && n.to === pathname) {
      return nextTrail;
    }

    if (n.children?.length) {
      const found = findKeyPathByTo(n.children, pathname, nextTrail);
      if (found) return found;
    }
  }

  return null;
}

function buildOpenByDepthFromPath(
  treeData: SidebarMenuNode[],
  pathname: string
): OpenByDepth {
  const keyPath = findKeyPathByTo(treeData, pathname);

  if (!keyPath) return {};

  const branchPath = keyPath.slice(0, -1);

  const next: OpenByDepth = {};
  branchPath.forEach((key, depth) => {
    next[depth] = key;
  });

  return next;
}

export default function Sidebar({
  isCollapsed,
  isMobileOpen = false,
  currentModule,
  menuData,
  onRequestExpand,
  onChangeModule,
}: SidebarProps) {
  const location = useLocation();

  const rawTree = useMemo<SidebarMenuNode[]>(() => {
    if (menuData?.length) return menuData;
    return MENU as SidebarMenuNode[];
  }, [menuData]);

  const dataTree = useMemo<SidebarMenuNode[]>(() => {
    return filterMenuByModule(rawTree, currentModule);
  }, [rawTree, currentModule]);

  const openByDepthAuto = useMemo<OpenByDepth>(() => {
    return buildOpenByDepthFromPath(dataTree, location.pathname);
  }, [dataTree, location.pathname]);

  const [openByDepthUser, setOpenByDepthUser] = useState<OpenByDepth>({});

  const openByDepth = useMemo<OpenByDepth>(() => {
    return { ...openByDepthAuto, ...openByDepthUser };
  }, [openByDepthAuto, openByDepthUser]);

  const navClassName =
    "sidebar-menu" +
    (isCollapsed ? " active" : "") +
    (isMobileOpen ? " m_active" : "");

  return (
    <nav className={navClassName}>
      {/* 모바일 상단 유틸 메뉴(헤더 모듈 메뉴와 동일한 데이터 사용) */}
      <ul className="mo-utile">
        {MODULE_MENUS.map((menu) => (
          <li
            key={menu.value}
            className={currentModule === menu.value ? "active" : ""}
          >
            <a
              href="#none"
              onClick={(e) => {
                e.preventDefault();
                onChangeModule?.(menu.value);
              }}
            >
              {menu.label}
            </a>
          </li>
        ))}
      </ul>

      <div id="sidebar" className="sidebar-wrap">
        <ul className="list-unstyled list-menu" id="accordion">
          {dataTree.map((node) => (
            <MenuNode
              key={node.key}
              node={node}
              depth={0}
              openByDepth={openByDepth}
              setOpenByDepth={setOpenByDepthUser}
              sidebarCollapsed={isCollapsed}
              onRequestExpand={onRequestExpand}
            />
          ))}
        </ul>
      </div>
    </nav>
  );
}