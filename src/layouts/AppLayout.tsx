import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "../widgets/Header/Header";
import Sidebar from "../widgets/Sidebar/Sidebar";
import type { ModuleType } from "../widgets/Sidebar/menuMock";

/**
 * AppLayout
 *
 * 역할
 * - 관리자 화면의 공통 프레임(헤더/사이드바/컨텐츠)을 담당한다.
 * - 라우팅으로 바뀌는 페이지는 <Outlet /> 자리에 렌더링된다.
 *
 * 핵심
 * - jQuery 없이 "사이드바 접힘/펼침" 상태를 React state로만 관리한다.
 * - 현재 선택된 모듈(currentModule)도 AppLayout이 관리한다.
 * - Header는 모듈 변경 트리거 역할
 * - Sidebar는 currentModule에 맞는 메뉴만 보여준다.
 */
export default function AppLayout() {
  /**
   * 데스크탑 사이드바 접힘 상태
   * - true  : 접힘(55px)  → .sidebar-menu.active 적용
   * - false : 펼침
   */
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  /**
   * 모바일 사이드바 오픈 상태
   * - true  : 오픈 → .sidebar-menu.m_active 적용 + 오버레이 표시
   * - false : 닫힘
   */
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  /**
   * 현재 선택된 시스템 모듈
   *
   * Header의
   * - Dashboard
   * - User Manual
   * - Contact
   *
   * 클릭에 따라 값이 바뀌고,
   * Sidebar는 이 값에 맞는 메뉴만 보여준다.
   */
  const [currentModule, setCurrentModule] = useState<ModuleType>("dashboard");

  /**
   * 현재 화면이 모바일인지 판단하는 함수
   * - 기존 레거시 코드 기준과 맞추기 위해 768px 사용
   */
  const isMobile = (): boolean => window.innerWidth <= 768;

  /**
   * 햄버거 버튼 클릭 로직(하나로 통일)
   * - 모바일이면: m_active 토글
   * - 데스크탑이면: active 토글(접힘/펼침)
   */
  const handleHamburgerClick = (): void => {
    if (isMobile()) {
      setIsMobileOpen((prev) => !prev);
      return;
    }

    setIsSidebarCollapsed((prev) => !prev);
  };

  /**
   * 모바일 오버레이 클릭 시 닫기
   */
  const closeMobile = (): void => {
    setIsMobileOpen(false);
  };

  /**
   * Header 모듈 클릭 시 실행
   *
   * 예)
   * - dashboard
   * - manual
   * - contact
   *
   * 추가 UX:
   * - 모듈이 바뀌면 모바일 메뉴는 닫는다.
   * - 데스크탑에서는 펼쳐진 상태로 보는 것이 자연스러워서
   *   접힘 상태를 해제하도록 처리할 수도 있다.
   */
  const handleChangeModule = (module: ModuleType): void => {
    setCurrentModule(module);
    setIsMobileOpen(false);

    // 모듈 전환 시 메뉴를 보기 쉽게 펼쳐두기
    setIsSidebarCollapsed(false);
  };

  /**
   * 리사이즈 시 상태 정리
   *
   * 문제 상황 예)
   * - 모바일에서 메뉴를 열어둔 상태(isMobileOpen=true)로 화면을 넓히면
   *   m_active가 남아서 레이아웃이 꼬일 수 있다.
   *
   * 해결
   * - 데스크탑으로 넘어가면 모바일 오픈은 강제로 닫는다.
   */
  useEffect(() => {
    function handleResize(): void {
      const nowMobile = isMobile();

      if (!nowMobile) {
        setIsMobileOpen(false);
      }
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /**
   * ESC 키로 모바일 메뉴 닫기
   */
  useEffect(() => {
    function handleEsc(e: KeyboardEvent): void {
      if (e.key === "Escape") {
        setIsMobileOpen(false);
      }
    }

    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <>
      <Header
        /**
         * Header는 표현/클릭 트리거 역할만 한다.
         * - 현재 선택된 모듈 표시
         * - 모듈 변경 이벤트 전달
         * - 햄버거 클릭 전달
         */
        isSidebarCollapsed={isSidebarCollapsed}
        isMobileOpen={isMobileOpen}
        currentModule={currentModule}
        onHamburgerClick={handleHamburgerClick}
        onChangeModule={handleChangeModule}
      />

      <Sidebar
        /**
         * Sidebar는 className으로 레거시 CSS를 유지한다.
         * - active   : 데스크탑 접힘
         * - m_active : 모바일 오픈
         *
         * currentModule에 맞는 메뉴만 렌더링한다.
         */
        isCollapsed={isSidebarCollapsed}
        isMobileOpen={isMobileOpen}
        currentModule={currentModule}
        /**
         * 접힌 상태에서 1Lv 메뉴를 클릭하면
         * Sidebar가 "펼쳐달라" 요청할 수 있다.
         */
        onRequestExpand={() => setIsSidebarCollapsed(false)}
        onChangeModule={handleChangeModule}
      />

      {/* 모바일 오버레이(검은 배경) */}
      {isMobileOpen && (
        <div
          className="sidebar-dim"
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}

      <div id="content">
        <main id="main-content">
          <Outlet />
        </main>
        <footer>Copyright © SOLUTIS ALL RIGHTS RESERVED.</footer>
      </div>
    </>
  );
}

/**
 * ===============================
 * 개발자 인수인계 메모
 * ===============================
 *
 * 1) 이 레이아웃은 jQuery를 사용하지 않는다.
 *    - 사이드바 접힘/모바일 오픈은 React state로만 관리한다.
 *
 * 2) currentModule 상태를 추가로 관리한다.
 *    - Header에서 모듈 클릭
 *    - AppLayout이 currentModule 변경
 *    - Sidebar가 currentModule에 맞는 메뉴만 렌더링
 *
 * 3) 메뉴와 모듈 관계는 1:1이 아니라 N:N 구조를 가정한다.
 *    - 하나의 메뉴가 여러 모듈에 동시에 포함될 수 있다.
 *    - 따라서 menuMock에서 module 기준 "메뉴 묶음 분리"가 아니라
 *      "각 메뉴가 어떤 모듈에 속하는지"를 가지고 필터링하는 방식이 적절하다.
 *
 * 4) 이 파일은 현재
 *    - 사이드바 상태
 *    - 모바일 상태
 *    - 현재 모듈 상태
 *    를 관리하는 컨트롤 타워 역할이다.
 */