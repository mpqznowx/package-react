import { useState } from "react";
import { TreeSelect } from "antd";
import type { TreeSelectProps } from "antd";
import PageTitleBar, {
  type PageTitleBarAction,
} from "@shared/ui/PageTitleBar/PageTitleBar";

const { SHOW_PARENT } = TreeSelect;

type AntTreeSelectSamplePageProps = {
  title: string;
};

type TreeOption = {
  title: string;
  value: string;
  key: string;
  children?: TreeOption[];
};

/**
 * Tree 데이터 샘플
 */
const treeData: TreeOption[] = [
  {
    title: "Node1",
    value: "0-0",
    key: "0-0",
    children: [
      {
        title: "Child Node1",
        value: "0-0-0",
        key: "0-0-0",
      },
    ],
  },
  {
    title: "Node2",
    value: "0-1",
    key: "0-1",
    children: [
      {
        title: "Child Node3",
        value: "0-1-0",
        key: "0-1-0",
      },
      {
        title: "Child Node4",
        value: "0-1-1",
        key: "0-1-1",
      },
      {
        title: "Child Node5",
        value: "0-1-2",
        key: "0-1-2",
      },
    ],
  },
];

export default function AntTreeSelectSamplePage({
  title,
}: AntTreeSelectSamplePageProps) {
  /**
   * 선택값 상태
   */
  const [value, setValue] = useState<string[]>(["0-0-0"]);

  /**
   * PageTitleBar 버튼
   */
  const actions: PageTitleBarAction[] = [
    {
      label: "조회",
      onClick: () => console.log("조회"),
    },
    {
      label: "초기화",
      variant: "type",
      onClick: () => setValue([]),
    },
    {
      label: "확인",
      variant: "type02",
      onClick: () => console.log("선택값:", value),
    },
  ];

  /**
   * TreeSelect props
   */
  const treeProps: TreeSelectProps<string[]> = {
    treeData,
    value,
    onChange: (newValue) => {
      console.log("onChange:", newValue);
      setValue(newValue);
    },
    treeCheckable: true,
    showCheckedStrategy: SHOW_PARENT,
    placeholder: "Please select",
    style: { width: "100%" },
  };

  return (
    <>
      <PageTitleBar title={title} actions={actions} />

      <div className="content-box">
        <div className="form-row">
          <div className="col-md-12">
            <div className="form-group form-custom">
              <label>Ant TreeSelect 샘플</label>

              <div className="row align-items-center mx-0">
                <div className="col-md-12 px-0">
                  <TreeSelect
                    {...treeProps}
                    className="legacy-tree-select"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/**
 * ============================================================
 * AntTreeSelectSamplePage 설명
 * ============================================================
 *
 * TreeSelect 주요 옵션
 *
 * treeData
 *  - 트리 구조 데이터
 *
 * treeCheckable
 *  - 체크박스 선택 가능
 *
 * showCheckedStrategy
 *  SHOW_PARENT
 *  - 부모만 표시
 *
 * value
 *  - 현재 선택된 값
 *
 * onChange
 *  - 선택 변경 이벤트
 *
 */