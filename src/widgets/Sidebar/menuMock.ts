import type { SidebarMenuNode } from "./Sidebar";

/**
 * 시스템 모듈 타입
 *
 * - dashboard : Dashboard 모듈
 * - manual    : User Manual 모듈
 * - contact   : Contact 모듈
 */
export type ModuleType = "dashboard" | "manual" | "contact";

/**
 * 메뉴와 모듈 관계는 1:1이 아니라 N:N 구조를 가정한다.
 * 즉 하나의 메뉴가 여러 모듈에 동시에 포함될 수 있다.
 */
export const MENU: (SidebarMenuNode & { modules?: ModuleType[] })[] = [
  {
    key: "components",
    icon: "fa fa-area-chart",
    label: "Components",
    modules: ["dashboard", "manual"],
    children: [
      {
        key: "c1",
        label: "Sample",
        to: "/sample",
        modules: ["dashboard", "manual"],
      },
      {
        key: "c2",
        label: "Sample List",
        to: "/sample-list",
        modules: ["dashboard"],
      },
      {
        key: "c3",
        label: "ant-modal",
        to: "/ant-modal",
        modules: ["dashboard", "manual", "contact"],
      },
      {
        key: "c4",
        label: "ant-tabs",
        to: "/ant-tabs",
        modules: ["manual"],
      },
      {
        key: "c5",
        label: "ant-multi-select",
        to: "/ant-multi-select",
        modules: ["dashboard"],
      },
      {
        key: "c6",
        label: "ant-tree-select",
        to: "/ant-tree-select",
        modules: ["dashboard"],
      },
      {
        key: "c7",
        label: "ant-collapse",
        to: "/ant-collapse",
        modules: ["dashboard"],
      },
    ],
  },

  {
    key: "sample-page",
    icon: "fa fa-recycle",
    label: "샘플 페이지",
    modules: ["contact"],
    children: [
      {
        key: "sp1",
        label: "목록 페이지",
        to: "/sample-list",
        modules: ["contact"],
      },
      {
        key: "sp2",
        label: "화살표 탭 페이지",
        to: "/sample",
        modules: ["contact"],
      },
      {
        key: "sp3",
        label: "탭 페이지",
        to: "/sample2",
        modules: ["contact"],
      },
      {
        key: "sp4",
        label: "2분할 페이지",
        to: "/users",
        modules: ["contact"],
      },
      {
        key: "sp5",
        label: "제품규제 인트로",
        to: "/setting",
        modules: ["contact"],
      },
    ],
  },
];

/**
 * Header / Sidebar 공통 모듈 메뉴 목록
 */
export const MODULE_MENUS: { label: string; value: ModuleType }[] = [
  { label: "Dashboard", value: "dashboard" },
  { label: "User Manual", value: "manual" },
  { label: "Contact", value: "contact" },
];