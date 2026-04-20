import { useState } from "react";
import PageTitleBar, {
  type PageTitleBarAction,
} from "@shared/ui/PageTitleBar/PageTitleBar";

import { Input } from "@shared/ui/inputs/Input";
import { Textarea } from "@shared/ui/inputs/Textarea";
import { Select } from "@shared/ui/inputs/Select";
import { Checkbox } from "@shared/ui/inputs/Checkbox";
import { Radio } from "@shared/ui/inputs/Radio";
import { FileInput } from "@shared/ui/inputs/FileInput";

import { FormField } from "@shared/ui/fields/FormField";
import { FormFieldGroup } from "@shared/ui/fields/FormFieldGroup";
import { InputField } from "@shared/ui/fields/InputField";
import { SelectField } from "@shared/ui/fields/SelectField";
import { RadioField } from "@shared/ui/fields/RadioField";
import { CheckboxField } from "@shared/ui/fields/CheckboxField";
import { TextareaField } from "@shared/ui/fields/TextareaField";
import { FileInputField } from "@shared/ui/fields/FileInputField";
import { DatePickerField } from "@shared/ui/fields/DatePickerField";
import { DateRangePickerField } from "@shared/ui/fields/DateRangePickerField";
import { CheckboxGroup } from "@shared/ui/fields/CheckboxGroup";
import { RadioGroup } from "@shared/ui/fields/RadioGroup";
import { SelectInputField } from "@shared/ui/fields/SelectInputField";
import { PopupInputField } from "@shared/ui/fields/PopupInputField";

type SampleListPageProps = {
  title: string;
};

type SearchFormState = {
  keyword: string;
  region: string;
  status: string;

  beforeWork?: string;

  workPeriod1Date?: string;
  workPeriod1Type1?: string;
  workPeriod1Type2?: string;

  workPeriod2Date?: string;
  workPeriod2Type?: string;

  restTime1?: string;
  restTime2?: string;

  sampleInput?: string;
  sampleTextarea?: string;
  popupUser?: string;
};

export default function SampleListPage({ title }: SampleListPageProps) {
  const actions: PageTitleBarAction[] = [
    {
      label: "조회",
      onClick: () => {
        console.log("조회");
        console.log("검색조건:", form);
      },
    },
    {
      label: "목록",
      variant: "type",
      onClick: () => {
        console.log("목록");
      },
    },
    {
      label: "확정",
      variant: "type02",
      onClick: () => {
        console.log("확정");
      },
    },
  ];

  const [form, setForm] = useState<SearchFormState>({
    keyword: "",
    region: "",
    status: "A",

    beforeWork: "",

    workPeriod1Date: "",
    workPeriod1Type1: "ABC2C",
    workPeriod1Type2: "ABC2C",

    workPeriod2Date: "ABC201906-12",
    workPeriod2Type: "시간",

    restTime1: "ABC201906",
    restTime2: "ABC201906",

    sampleInput: "",
    sampleTextarea: "",
    popupUser: "",
  });

  const regionOptions = [
    {
      code: "seoul",
      name: "서울 서울 서울 서울 서울 서울 서울 서울 서울 서울 서울 서울 서울 서울",
    },
    { code: "incheon", name: "인천" },
    { code: "busan", name: "부산" },
  ];

  const statusOptions = [
    { code: "A", name: "전체" },
    { code: "B", name: "현행" },
    { code: "C", name: "시행예정" },
  ];

  const envOptions = [
    { code: "E", name: "환경" },
    { code: "S", name: "안전" },
    { code: "H", name: "보건" },
  ];

  const sampleSelectOptions = [
    { value: "opt1", label: "옵션 1" },
    { value: "opt2", label: "옵션 2" },
    { value: "opt3", label: "옵션 3" },
  ];

  return (
    <>
      <PageTitleBar title={title} actions={actions} />

      {/* =========================================================
          1) 조회조건 샘플
         ========================================================= */}
      <div className="content-box">
        {/* 1행 */}
        <div className="row">
          <SelectField
            field={{ label: "지역", className: "col-md-4" }}
            input={{
              name: "region",
              value: form.region || undefined,
              placeholder: "지역을 선택하세요",
              allowClear: true,
              popupMatchSelectWidth: false,
              valueKey: "code",
              labelKey: "name",
              items: regionOptions,
              onChange: (e) =>
                setForm((prev) => ({
                  ...prev,
                  region: String(e.value ?? ""),
                })),
            }}
            required
          />

          <InputField
            field={{ label: "검색어", className: "col-md-4" }}
            input={{
              name: "keyword",
              value: form.keyword,
              placeholder: "검색어를 입력하세요",
              onChange: (e) =>
                setForm((prev) => ({
                  ...prev,
                  keyword: e.target.value,
                })),
            }}
          />

          <RadioField
            field={{ label: "구분", className: "col-md-4" }}
            input={{
              name: "status",
              valueKey: "code",
              labelKey: "name",
              items: statusOptions,
              defaultChecked: form.status,
              onChange: (e) =>
                setForm((prev) => ({
                  ...prev,
                  status: e.target.value,
                })),
            }}
          />
        </div>

        {/* 2행 */}
        <div className="row">
          <CheckboxField
            field={{ label: "환경분야", className: "col-md-4" }}
            input={{
              name: "env",
              valueKey: "code",
              labelKey: "name",
              items: envOptions,
              defaultChecked: ["E", "H"],
            }}
          />

          <DatePickerField
            field={{ label: "공포일", className: "col-md-4" }}
            input={{
              name: "announceDate",
              placeholder: "날짜를 선택하세요.",
              style: { width: "100%" },
            }}
          />

          <DateRangePickerField
            field={{ label: "시행일", className: "col-md-4" }}
            input={{
              name: "applyDateRange",
              style: { width: "100%" },
              placeholder: ["시작일", "종료일"],
            }}
          />
        </div>

        {/* 3행 */}
        <div className="row">
          <div className="col-md-12">
            <FormField
              label="현 작업을 하기 전에 했던 작업을 작성해 주세요. (전 직장 작업내용을 포함하여 기입합니다.)"
              labelFor="beforeWork"
              required
            >
              <Textarea
                name="beforeWork"
                rows={3}
                value={form.beforeWork || ""}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    beforeWork: e.target.value,
                  }))
                }
                placeholder="내용을 입력하세요"
              />
            </FormField>
          </div>
        </div>

        {/* 4행 */}
        <div className="row">
          <div className="col-md-4">
            <FormFieldGroup label="작업기간(배차시점)">
              <div className="col-auto px-0 me-1">
                <InputField
                  input={{
                    name: "workPeriod1Date",
                    value: form.workPeriod1Date || "",
                    onChange: (e) =>
                      setForm((prev) => ({
                        ...prev,
                        workPeriod1Date: e.target.value,
                      })),
                    style: { width: 80 },
                  }}
                />
              </div>

              <div className="col-auto px-0 me-1">
                <Select
                  autoWidthByOptions
                  name="workPeriod1Type1"
                  value="ABC2D"
                  options={[
                    { value: "ccc", label: "vvvvvvv cccccv" },
                    { value: "ABC2D", label: "ABC2D" },
                  ]}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      workPeriod1Type1: String(e.value ?? ""),
                    }))
                  }
                />
              </div>

              <div className="col-auto px-0 me-1">
                <Select
                  autoWidthByOptions
                  name="workPeriod1Type2"
                  value={form.workPeriod1Type2 || undefined}
                  options={[
                    { value: "ABC2C 123 123 123 123 123 123", label: "ABC2C" },
                    { value: "AB", label: "ABC2D" },
                  ]}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      workPeriod1Type2: String(e.value ?? ""),
                    }))
                  }
                />
              </div>

              <div className="col-auto px-0">
                <span className="unit">하고 있음1</span>
              </div>
            </FormFieldGroup>
          </div>

          <div className="col-md-4">
            <FormFieldGroup label="작업기간(배차시점)">
              <div className="col-auto px-0 me-1">
                <InputField
                  input={{
                    name: "workPeriod2Date",
                    value: form.workPeriod2Date || "",
                    onChange: (e) =>
                      setForm((prev) => ({
                        ...prev,
                        workPeriod2Date: e.target.value,
                      })),
                    style: { width: 130 },
                  }}
                />
              </div>

              <div className="col-auto px-0 me-1">
                <Select
                  name= "workPeriod2Type"
                  value= {form.workPeriod2Type || undefined}
                  options={[
                    { value: "시간", label: "시간" },
                    { value: "일", label: "일" },
                  ]}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      workPeriod2Type: String(e.value ?? ""),
                    }))
                  }
                  style={{ width: 80 }}
                />
              </div>

              <div className="col-auto px-0">
                <span className="unit">근무중</span>
              </div>
            </FormFieldGroup>
          </div>

          <div className="col-md-4">
            <FormFieldGroup label="휴식시간(시간제외)">
              <div className="col-auto px-0 me-2">
                <InputField
                  input={{
                    name: "restTime1",
                    value: form.restTime1 || "",
                    onChange: (e) =>
                      setForm((prev) => ({
                        ...prev,
                        restTime1: e.target.value,
                      })),
                  }}
                  addonAfter="분씩"
                  groupStyle={{ width: 170 }}
                />
              </div>

              <div className="col-auto px-0 me-2">
                <InputField
                  input={{
                    name: "restTime2",
                    value: form.restTime2 || "",
                    onChange: (e) =>
                      setForm((prev) => ({
                        ...prev,
                        restTime2: e.target.value,
                      })),
                  }}
                  addonAfter="회"
                  groupStyle={{ width: 150 }}
                />
              </div>

              <div className="col-auto px-0">
                <span className="unit">휴식</span>
              </div>
            </FormFieldGroup>
          </div>
        </div>
      </div>

      {/* =========================================================
          2) 공통 input 컴포넌트 샘플
         ========================================================= */}
      <div className="content-box mt-3">
        <div className="row">
          <div className="col-md-12">
            <h4 className="mb-3">기본 Inputs 샘플</h4>
          </div>

          <div className="col-md-4">
            <FormField label="Input 단독" labelFor="sampleInput">
              <Input
                name="sampleInput"
                value={form.sampleInput || ""}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    sampleInput: e.target.value,
                  }))
                }
                placeholder="Input 샘플"
              />
            </FormField>
          </div>

          <div className="col-md-4">
            <FormField label="Select 단독" labelFor="sampleSelect">
              <Select
                name="sampleSelect"
                placeholder="선택하세요"
                options={sampleSelectOptions}
                style={{ width: "100%" }}
              />
            </FormField>
          </div>

          <div className="col-md-4">
            <FormField label="Textarea 단독" labelFor="sampleTextarea">
              <Textarea
                name="sampleTextarea"
                rows={3}
                value={form.sampleTextarea || ""}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    sampleTextarea: e.target.value,
                  }))
                }
              />
            </FormField>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6">
            <FormFieldGroup label="Checkbox 단독">
              <Checkbox
                name="sampleCheck"
                value="A"
                label="옵션 A"
                defaultChecked
              />
              <Checkbox name="sampleCheck" value="B" label="옵션 B" />
              <Checkbox name="sampleCheck" value="C" label="옵션 C" />
            </FormFieldGroup>
          </div>

          <div className="col-md-6">
            <FormFieldGroup label="Radio 단독">
              <Radio name="sampleRadio" value="1" label="1번" defaultChecked />
              <Radio name="sampleRadio" value="2" label="2번" />
              <Radio name="sampleRadio" value="3" label="3번" />
            </FormFieldGroup>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6">
            <FormField label="FileInput 단독" labelFor="sampleFile">
              <FileInput
                name="sampleFile"
                alertText={[
                  "현재는 UI 확인용 임시 버전입니다.",
                  "실제 업로드는 개발자 연결 후 동작합니다.",
                ]}
              />
            </FormField>
          </div>
        </div>
      </div>

      {/* =========================================================
          3) 공통 field 컴포넌트 샘플
         ========================================================= */}
      <div className="content-box mt-3">
        <div className="row">
          <div className="col-md-12">
            <h4 className="mb-3">Field 컴포넌트 샘플</h4>
          </div>

          <InputField
            field={{ label: "InputField", className: "col-md-4" }}
            input={{ name: "fieldInput", placeholder: "InputField 샘플" }}
          />

          <SelectField
            field={{ label: "SelectField", className: "col-md-4" }}
            input={{
              name: "fieldSelect",
              placeholder: "선택하세요",
              valueKey: "code",
              labelKey: "name",
              items: regionOptions,
            }}
          />

          <TextareaField
            field={{ label: "TextareaField", className: "col-md-4" }}
            input={{
              name: "fieldTextarea",
              placeholder: "TextareaField 샘플",
              rows: 3,
            }}
          />
        </div>

        <div className="row">
          <RadioField
            field={{ label: "RadioField", className: "col-md-4" }}
            input={{
              name: "fieldRadio",
              valueKey: "code",
              labelKey: "name",
              items: statusOptions,
              defaultChecked: "A",
            }}
          />

          <CheckboxField
            field={{ label: "CheckboxField", className: "col-md-4" }}
            input={{
              name: "fieldCheckbox",
              valueKey: "code",
              labelKey: "name",
              items: envOptions,
              defaultChecked: ["E"],
            }}
          />

          <FileInputField
            field={{ label: "FileInputField", className: "col-md-4" }}
            input={{
              name: "fieldFile",
              alertText: ["UI 샘플용 파일 컴포넌트"],
            }}
          />
        </div>

        <div className="row">
          <DatePickerField
            field={{ label: "DatePickerField", className: "col-md-4" }}
            input={{
              name: "fieldDate",
              placeholder: "날짜를 선택하세요",
              style: { width: "100%" },
            }}
          />

          <DateRangePickerField
            field={{ label: "DateRangePickerField", className: "col-md-4" }}
            input={{
              name: "fieldDateRange",
              placeholder: ["시작일", "종료일"],
              style: { width: "100%" },
            }}
          />

          <PopupInputField
            field={{ label: "PopupInputField", className: "col-md-4" }}
            input={{
              name: "popupUser",
              defaultValue: form.popupUser,
              openPopup: async () => ({ name: "홍길동" }),
              valueSelector: (result) => {
                const row = result as { name?: string };
                return row.name ?? "";
              },
              callback: (result) => {
                const row = result as { name?: string };
                setForm((prev) => ({
                  ...prev,
                  popupUser: row.name ?? "",
                }));
              },
            }}
          />
        </div>
      </div>

      {/* =========================================================
          4) 그룹/조합형 샘플
         ========================================================= */}
      <div className="content-box mt-3">
        <div className="row">
          <div className="col-md-12">
            <h4 className="mb-3">그룹 / 조합형 컴포넌트 샘플</h4>
          </div>

          <div className="col-md-4">
            <FormFieldGroup label="CheckboxGroup">
              <CheckboxGroup
                name="sampleCheckboxGroup"
                items={envOptions}
                code="code"
                label="name"
                defaultChecked={["E", "H"]}
              />
            </FormFieldGroup>
          </div>

          <div className="col-md-4">
            <FormFieldGroup label="RadioGroup">
              <RadioGroup
                name="sampleRadioGroup"
                items={statusOptions}
                code="code"
                label="name"
                defaultChecked="A"
              />
            </FormFieldGroup>
          </div>

          <SelectInputField
            field={{ label: "SelectInputField", className: "col-md-4" }}
            input={{
              select: {
                className: "me-1",
                name: "searchType",
                label: "검색구분",
                valueKey: "value",
                labelKey: "label",
                items: [
                  { value: "title", label: "제목" },
                  { value: "content", label: "내용" },
                ],
              },
              input: {
                name: "searchKeyword",
                label: "검색어",
                placeholder: "검색어를 입력하세요",
              },
            }}
          />
        </div>
      </div>

      {/* =========================================================
          5) 목록 영역 placeholder
         ========================================================= */}
      <div className="content-box mt-3">
        <div
          style={{
            minHeight: 300,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px dashed #d9d9d9",
            background: "#fafafa",
          }}
        >
          <span>그리드 영역 (추후 연결)</span>
        </div>
      </div>
    </>
  );
}