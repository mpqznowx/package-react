import { Collapse } from "antd";
import type { CollapseProps } from "antd";
import PageTitleBar, {
  type PageTitleBarAction,
} from "@shared/ui/PageTitleBar/PageTitleBar";

type AntCollapseSamplePageProps = {
  title: string;
};

export default function AntCollapseSamplePage({
  title,
}: AntCollapseSamplePageProps) {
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

  const items: CollapseProps["items"] = [
    {
      key: "1",
      label: "기본정보",
      children: <div>기본정보 Collapse 내용입니다.1</div>,
    },
    
  ];

  return (
    <>
      <PageTitleBar title={title} actions={actions} />

      <div className="content-box">
        <Collapse
          defaultActiveKey={["1"]}
          items={items}
          className="legacy-collapse"
          onChange={(key) => console.log("열린 패널:", key)}
        />
      </div>
    </>
  );
}

/**
 * ============================================================
 * AntCollapseSamplePage 설명
 * ============================================================
 *
 * 1) 이 페이지는 Ant Design Collapse 샘플 페이지다.
 *
 * 2) Collapse의 items 배열로 패널 제목(label)과 내용(children)을 정의한다.
 *
 * 3) defaultActiveKey를 사용하면 처음 열려 있을 패널을 지정할 수 있다.
 *
 * 4) 실무에서는
 *    - 기본정보 / 상세정보 / 이력정보 섹션 분리
 *    - 아코디언 형태의 상세 화면
 *    - 섹션별 열기/닫기 UI
 *    등에 사용할 수 있다.
 */