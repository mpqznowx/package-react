/**
 * menuList (백엔드에서 받은 flat 메뉴 데이터)를
 * Sidebar에서 사용하기 쉬운 "트리 구조"로 변환하는 함수
 *
 * 📌 왜 필요한가?
 * 백엔드 menuList 구조는 보통 이런 형태다.
 *
 * [
 *   { MODULE_CODE:"BUSINESS", TOP_MENU_CODE:"BIZ01", LVL:2, MENU_NAME:"사업소개" },
 *   { MODULE_CODE:"BUSINESS", TOP_MENU_CODE:"BIZ01", LVL:3, MENU_NAME:"개요", MENU_URL:"business/intro" },
 *   { MODULE_CODE:"BUSINESS", TOP_MENU_CODE:"BIZ01", LVL:3, MENU_NAME:"연혁", MENU_URL:"business/history" }
 * ]
 *
 * 하지만 Sidebar는 아래 같은 구조가 필요하다.
 *
 * [
 *   {
 *     key: "BIZ01",
 *     label: "사업소개",
 *     icon: "...",
 *     children: [
 *       { key:"business/intro", label:"개요", to:"business/intro" },
 *       { key:"business/history", label:"연혁", to:"business/history" }
 *     ]
 *   }
 * ]
 *
 * 그래서 flat 데이터를 tree로 변환하는 역할을 한다.
 */

export function normalizeMenu(menuList = [], pathname = "") {

  /**
   * 1️ 현재 URL에서 "모듈 코드" 추출
   *
   * 예)
   * "/business/intro"
   *
   * split("/") → ["", "business", "intro"]
   *
   * [1] → "business"
   *
   * toUpperCase() → "BUSINESS"
   *
   * 즉 현재 페이지가 속한 모듈을 찾기 위한 코드
   */
  const moduleCode = (pathname.split("/")[1] || "").toUpperCase();



  /**
   * 2️ 현재 모듈에 해당하는 메뉴만 필터
   *
   * menuList 전체에는 여러 모듈 메뉴가 섞여 있을 수 있음
   * 그래서 MODULE_CODE 기준으로 필터링
   */
  const filteredMenus = menuList.filter(
    (menu) => menu.MODULE_CODE === moduleCode
  );



  /**
   * 3️ Sidebar용 그룹 객체 생성
   *
   * 구조 예
   *
   * {
   *   BIZ01: {
   *     key:"BIZ01",
   *     label:"사업소개",
   *     icon:"fa fa-...",
   *     children:[]
   *   }
   * }
   *
   * 이후 children에 LVL3 메뉴가 들어간다.
   */
  const groups = {};



  /**
   * 4️ menuList를 순회하면서
   * LVL2 → 부모
   * LVL3 → 자식
   *
   * 형태로 트리 구조 생성
   */
  filteredMenus.forEach((item) => {

    const topCode = item.TOP_MENU_CODE;



    /**
     * 4-1️ 부모 메뉴 생성
     *
     * 조건
     * - 아직 그룹이 없고
     * - PARENT_MENU_CODE !== "*"
     *
     * 개발자 원본 코드에서도 intro 페이지는 제외하는 로직이 있음
     */
    if (!groups[topCode] && item.PARENT_MENU_CODE !== "*") {

      groups[topCode] = {
        key: topCode,                        // React key
        label: item.TOP_MENU_NAME,           // 메뉴 이름
        icon: item.FONT_AWESOME_ICON,        // 아이콘
        children: [],                        // 자식 메뉴 배열
      };

    }



    /**
     * 4-2️ LVL3 메뉴는 children에 push
     */
    if (item.LVL === 3 && groups[topCode]) {

      groups[topCode].children.push({

        /**
         * key는 React에서 리스트 렌더링할 때 필요
         *
         * MENU_URL이 있으면 그것을 사용
         * 없으면 fallback key 생성
         */
        key: item.MENU_URL || `${topCode}-${item.MENU_NAME}`,

        label: item.MENU_NAME,

        /**
         * 실제 라우팅 주소
         *
         * 예
         * "business/intro"
         */
        to: item.MENU_URL,
      });

    }

  });



  /**
   * 5️ 객체 → 배열 변환
   *
   * groups 구조
   *
   * {
   *   BIZ01: {...},
   *   BIZ02: {...}
   * }
   *
   * → Sidebar는 배열이 필요
   */
  return Object.values(groups);

}