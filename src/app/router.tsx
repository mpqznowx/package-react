import { createBrowserRouter } from "react-router-dom";

import AppLayout from "../layouts/AppLayout";
import Dashboard from "../pages/Dashboard";
import Sample from "../pages/Sample";
import UsersPage from "../pages/UsersPage";
import SettingsPage from "../pages/SettingsPage";
import SampleListPage from "../pages/SampleListPage";
import AntModalSamplePage from "../pages/AntModalSamplePage";
import AntTabsSamplePage from "../pages/AntTabsSamplePage";
import AntMultiSelectSamplePage from "../pages/AntMultiSelectSamplePage";
import AntTreeSelectSamplePage from "../pages/AntTreeSelectSamplePage";
import AntCollapseSamplePage from "@pages/AntCollapseSamplePage";

/**
 * router.tsx
 *
 * 역할
 * - URL(path)과 페이지(element)를 연결하는 라우터 설정 파일
 * - 모든 페이지는 AppLayout 안에서 렌더링된다.
 *
 * 구조
 * path: URL 경로
 * element: 화면에 렌더링할 컴포넌트
 *
 * 현재 동작 방식
 * /
 *   → AppLayout
 *      └ Outlet 위치에 children 페이지가 들어감
 *
 * 예)
 * /users
 *   → AppLayout은 공통 유지
 *   → Outlet 안에 UsersPage 렌더링
 *
 * 참고
 * - createBrowserRouter는 React Router v6.4+ 방식
 * - 객체 기반으로 라우팅을 정의할 수 있어서 구조를 보기 쉽다.
 */
const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      /**
       * index: true
       * - 부모 경로("/")로 들어왔을 때 기본으로 보여줄 페이지
       */
      { index: true, element: <Dashboard /> },

      /**
       * 일반 자식 라우트
       * - /sample
       * - /sample2
       * - /setting
       * - /users
       * - /sample-list
       */
      { path: "sample", element: <Sample title="Sample" /> },
      { path: "sample2", element: <Sample title="Sample2" /> },
      { path: "setting", element: <SettingsPage title="SettingsPage" /> },
      { path: "users", element: <UsersPage title="UsersPage" /> },
      {
        path: "sample-list",
        element: <SampleListPage title="SampleListPage" />,
      },
      {
        path: "ant-modal",
        element: <AntModalSamplePage title="AntModalSamplePage" />,
      },
      {
        path: "ant-tabs",
        element: <AntTabsSamplePage title="AntTabsSamplePage" />,
      },
      {
        path: "ant-multi-select",
        element: <AntMultiSelectSamplePage title="AntMultiSelectSamplePage" />,
      },
      {
        path: "ant-tree-select",
        element: <AntTreeSelectSamplePage title="AntTreeSelectSamplePage" />,
      },
      {
        path: "ant-collapse",
        element: <AntCollapseSamplePage title="AntCollapseSamplePage" />,
      },
    ],
  },
]);

export default router;
