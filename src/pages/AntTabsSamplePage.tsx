import { Tabs } from "antd";
import type { TabsProps } from "antd";
import PageTitleBar, {
  type PageTitleBarAction,
} from "@shared/ui/PageTitleBar/PageTitleBar";

type AntTabsSamplePageProps = {
  title: string;
};

export default function AntTabsSamplePage({
  title,
}: AntTabsSamplePageProps) {
  const actions: PageTitleBarAction[] = [
    {
      label: "조회",
      onClick: () => console.log("조회"),
    },
    {
      label: "목록",
      variant: "type",
      onClick: () => console.log("목록"),
    },
    {
      label: "확정",
      variant: "type02",
      onClick: () => console.log("확정"),
    },
  ];

  const items: TabsProps["items"] = [
    {
      key: "1",
      label: "기본정보",
      children: (
        <div>
            기본정보 탭 내용입니다.1
        </div>
      ),
    },
    {
      key: "2",
      label: "상세정보",
      children: (
        <div>
            기본정보 탭 내용입니다.2
        </div>
      ),
    },
    {
      key: "3",
      label: "이력정보",
      children: (
        <div>
            기본정보 탭 내용입니다.3
        </div>
      ),
    },
  ];

  return (
    <>
      <PageTitleBar title={title} actions={actions} />

      <div className="content-box">
        <Tabs
          defaultActiveKey="1"
          items={items}
          className="legacy-tabs"
          onChange={(key) => console.log("선택된 탭:", key)}
        />
      </div>
    </>
  );
}

/**
 * ============================================================
 * AntTabsSamplePage 설명
 * ============================================================
 *
 * 1) 이 페이지는 Ant Design Tabs 샘플 페이지다.
 *
 * 2) Tabs의 items 배열로 탭 제목(label)과 내용(children)을 정의한다.
 *
 * 3) 각 탭 내부 내용은 레거시 구조(content-box / form-row / col-md-*)를
 *    유지한 상태로 넣을 수 있다.
 *
 * 4) 실무에서는
 *    - 기본정보 / 상세정보 / 이력정보
 *    - 탭별 폼 분리
 *    - 탭별 목록/상세 섹션 분리
 *    등에 사용할 수 있다.
 */