import { useState } from "react";
import { Select, Space, Tooltip } from "antd";
import type { SelectProps } from "antd";
import PageTitleBar, {
  type PageTitleBarAction,
} from "@shared/ui/PageTitleBar/PageTitleBar";

type AntMultiSelectSamplePageProps = {
  title: string;
};

type MultiOption = {
  label: string;
  value: string;
};

/**
 * 샘플 옵션 데이터 생성
 */
const options: MultiOption[] = [];
for (let i = 10; i < 36; i++) {
  const value = i.toString(36) + i;
  options.push({
    label: `Long Label: ${value}`,
    value,
  });
}

export default function AntMultiSelectSamplePage({
  title,
}: AntMultiSelectSamplePageProps) {
  const actions: PageTitleBarAction[] = [
    {
      label: "조회",
      onClick: () => console.log("조회"),
    },
    {
      label: "초기화",
      variant: "type",
      onClick: () => setValue(["a10", "c12", "h17", "j19", "k20"]),
    },
    {
      label: "확인",
      variant: "type02",
      onClick: () => console.log("선택값:", value),
    },
  ];

  /**
   * 선택값 상태
   */
  const [value, setValue] = useState<string[]>([
    "a10 a10 a10 a10 a10 a10 a10 a10 a10 a10",
    "c12",
    "h17",
    "j19",
    "k20",
  ]);

  /**
   * 공통 Select props
   */
  const sharedProps: SelectProps<string[], MultiOption> = {
    // mode: "multiple",
    style: { width: "100%" },
    options,
    placeholder: "Select Item...",
    maxTagCount: "responsive",
  };

  return (
    <>
      <PageTitleBar title={title} actions={actions} />

      <div className="content-box">
        <div className="form-row">
          <div className="col-md-12">
            <div className="form-group form-custom">
              <label>Ant Multi Select 샘플</label>

              <div className="row align-items-center mx-0">
                <div className="col-md-auto px-0">
                  <Space
                    direction="vertical"
                    style={{ width: "100%" }}
                    size={16}
                  >
                    {/* 1. 기본 멀티셀렉트 */}
                    <div>
                      <div className="mb-2">기본 멀티셀렉트</div>
                      <Select
                        {...sharedProps}
                        className="legacy-multi-select"
                        value={value}
                        onChange={setValue}
                      />
                      <Select
                        {...sharedProps}
                        showSearch
                        className="legacy-multi-select"
                        popupMatchSelectWidth={false}
                        classNames={{
                          popup: { root: "auto-width-select-popup" },
                        }}
                      />
                    </div>

                    {/* 2. disabled */}
                    <div>
                      <div className="mb-2">비활성화</div>
                      <Select
                        {...sharedProps}
                        className="legacy-multi-select"
                        disabled
                      />
                    </div>

                    {/* 3. maxTagPlaceholder + Tooltip */}
                    <div>
                      <div className="mb-2">툴팁 포함 축약 태그</div>
                      <Select
                        {...sharedProps}
                        className="legacy-multi-select"
                        value={value}
                        onChange={setValue}
                        maxTagPlaceholder={(omittedValues) => (
                          <Tooltip
                            styles={{ root: { pointerEvents: "none" } }}
                            title={omittedValues
                              .map(({ label }) => label)
                              .join(", ")}
                          >
                            <span>+ 더보기</span>
                          </Tooltip>
                        )}
                      />
                    </div>
                  </Space>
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
 * AntMultiSelectSamplePage 설명
 * ============================================================
 *
 * 1) 이 페이지는 Ant Design Select의 mode="multiple" 샘플 페이지다.
 *
 * 2) 주요 속성
 *    - mode="multiple"        : 멀티 선택
 *    - options                : 선택 목록 데이터
 *    - value                  : 현재 선택값 배열
 *    - onChange               : 선택값 변경 핸들러
 *    - maxTagCount="responsive": 태그가 많을 때 자동 축약
 *
 * 3) maxTagPlaceholder
 *    - 화면에 다 보이지 않는 선택값들을
 *      사용자 정의 텍스트/툴팁으로 표시할 수 있다.
 *
 * 4) 실무에서는
 *    - 다중 카테고리 선택
 *    - 다중 사용자 선택
 *    - 다중 태그 선택
 *    등에 사용할 수 있다.
 */
