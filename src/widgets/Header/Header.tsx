import { useEffect, useRef, useState } from "react";
import {MODULE_MENUS, type ModuleType,} from "../Sidebar/menuMock";

/**
 * HeaderProps
 *
 * AppLayout에서 Header로 내려주는 props 타입
 */
type HeaderProps = {
  /**
   * 데스크탑에서 사이드바가 접힌 상태인지 여부
   * - true면 header에 "on" 클래스 추가
   */
  isSidebarCollapsed: boolean;

  /**
   * 모바일 메뉴 열림 상태
   * - 현재는 Header UI에서 직접 쓰진 않지만
   *   필요 시 확장 가능하도록 유지
   */
  isMobileOpen?: boolean;

  /**
   * 현재 선택된 모듈
   * - dashboard
   * - manual
   * - contact
   */
  currentModule: ModuleType;

  /**
   * 햄버거 버튼 클릭 시 호출
   * - 실제 상태 변경은 부모(AppLayout)가 담당
   */
  onHamburgerClick: () => void;

  /**
   * 상단 모듈 클릭 시 호출
   * - 실제 currentModule 변경은 부모(AppLayout)가 담당
   */
  onChangeModule: (module: ModuleType) => void;
};

/**
 * Header(상단바)
 *
 * 역할
 * - 햄버거 버튼 클릭 시 부모(AppLayout)에게 토글 요청
 * - 상단 모듈 탭 클릭 시 부모(AppLayout)에게 현재 모듈 변경 요청
 * - 우측 dropdown(내 정보)은 Header 내부 state로만 제어
 * - jQuery 같은 DOM 조작은 하지 않는다
 */
export default function Header({
  isSidebarCollapsed,
  currentModule,
  onHamburgerClick,
  onChangeModule,
}: HeaderProps) {
  /**
   * dropdown 열림/닫힘 상태
   */
  const [isUserOpen, setIsUserOpen] = useState(false);

  /**
   * 바깥 클릭 감지용 ref
   * - header 영역 밖을 클릭하면 dropdown 닫힘
   */
  const headerRef = useRef<HTMLElement | null>(null);

  const toggleUserDropdown = (): void => {
    setIsUserOpen((prev) => !prev);
  };


  /**
   * 바깥 클릭 시 닫기 + ESC 닫기
   */
  useEffect(() => {
    function handleDocClick(e: MouseEvent): void {
      if (!headerRef.current) return;

      const target = e.target as Node | null;
      if (target && !headerRef.current.contains(target)) {
        setIsUserOpen(false);
      }
    }

    function handleEsc(e: KeyboardEvent): void {
      if (e.key === "Escape") {
        setIsUserOpen(false);
      }
    }

    document.addEventListener("mousedown", handleDocClick);
    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("mousedown", handleDocClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={"header" + (isSidebarCollapsed ? " on" : "")}
    >
      {/* s : sidebar-header (로고 영역) */}
      <div className="sidebar-header">
        <h1 className="navbar-brand">
          <a href="/">
            <span style={{ color: "#fff", fontWeight: 800 }}>KGP</span>
          </a>
        </h1>
      </div>
      {/* e : sidebar-header */}

      {/* s : nav-wrap */}
      <div className="nav-wrap">
        {/* 햄버거 버튼: 상태 변경은 부모(AppLayout)에서 처리 */}
        <button
          type="button"
          id="sidebarCollapse"
          className="btn btn-info"
          onClick={onHamburgerClick}
        >
          <i className="fa fa-bars" />
          <span className="blind">사이드 메뉴 열기/닫기</span>
        </button>

        {/* s : top-utile (상단 시스템 모듈 메뉴) */}
        <div className="top-utile">
          <ul>
            {MODULE_MENUS.map((menu) => (
              <li
                key={menu.value}
                className={currentModule === menu.value ? "active" : ""}
              >
                <a
                  href="#none"
                  onClick={(e) => {
                    e.preventDefault();
                    onChangeModule(menu.value);
                  }}
                >
                  {menu.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {/* e : top-utile */}

        {/* s : top-myinfo (우측 사용자 영역) */}
        <div className="top-myinfo">
          <ul className="top-infoList">
            {/* 알림 버튼(샘플) */}
            <li>
              <button type="button" className="btn bell_btn">
                <span className="badge badge-pill badge-danger">10</span>
                <i className="fa fa-bell-o" />
              </button>
            </li>

            {/* dropdown */}
            <li className={"dropdown" + (isUserOpen ? " show" : "")}>
              <a
                href="#none"
                role="button"
                aria-expanded={isUserOpen}
                onClick={(e) => {
                  e.preventDefault();
                  toggleUserDropdown();
                }}
              >
                <i className="fa fa-user faLeft" />
                관리자님
                <i className="fa fa-chevron-down faRight" />
              </a>

              <div
                className={
                  "dropdown-menu info-02" + (isUserOpen ? " show" : "")
                }
              >
                <a
                  className="dropdown-item"
                  href="#none"
                  onClick={(e) => e.preventDefault()}
                >
                  비밀번호 변경
                </a>
                <a
                  className="dropdown-item"
                  href="#none"
                  onClick={(e) => e.preventDefault()}
                >
                  기타 변경
                </a>
                <a
                  className="dropdown-item"
                  href="#none"
                  onClick={(e) => e.preventDefault()}
                >
                  로그아웃
                </a>
              </div>
            </li>

            <li>
              <span style={{ color: "#fff", fontSize: 12 }}>KD</span>
            </li>
          </ul>
        </div>
        {/* e : top-myinfo */}
      </div>
      {/* e : nav-wrap */}
    </header>
  );
}

/**
 * ===============================
 * 개발자 인수인계 메모
 * ===============================
 *
 * 1) Header는 jQuery로 DOM을 조작하지 않는다.
 *    - 사이드바 상태 변경은 AppLayout이 담당
 *    - 모듈(currentModule) 상태 변경도 AppLayout이 담당
 *
 * 2) top-utile 영역은 "시스템 모듈 메뉴" 역할을 한다.
 *    - Dashboard
 *    - User Manual
 *    - Contact
 *
 * 3) 모듈 클릭 시
 *    - Header는 onChangeModule(module)만 호출
 *    - 실제 상태 변경과 Sidebar 메뉴 변경은 부모(AppLayout/Sidebar)에서 처리
 *
 * 4) dropdown 열림/닫힘은 Header 내부 state(isUserOpen)로 제어한다.
 *    - 바깥 클릭/ESC로 닫히도록 이벤트를 등록한다.
 */