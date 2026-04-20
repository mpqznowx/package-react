import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import router from "./app/router";

import "antd/dist/reset.css";
import "./assets/css/bootstrap.min.css";
import "./styles/style.css";

/**
 * main.tsx
 *
 * ✅ React 앱의 시작점
 * - index.html 안의 #root 요소에 React 앱을 렌더링한다.
 * - RouterProvider를 통해 app/router.tsx(또는 router.jsx)에 정의한 라우팅을 실행한다.
 *
 * ✅ 현재 구조
 * main.tsx
 *   → RouterProvider
 *   → router
 *   → AppLayout
 *   → Header / Sidebar / Outlet(페이지)
 *
 * ✅ 참고
 * - 지금 프로젝트는 App.tsx를 엔트리로 쓰지 않고,
 *   main.tsx에서 RouterProvider를 직접 실행하는 구조다.
 * - 따라서 Vite 기본 App.jsx 샘플 파일은 실제로 사용되지 않을 수 있다.
 */
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);