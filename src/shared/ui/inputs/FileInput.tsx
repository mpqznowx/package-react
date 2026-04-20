import { useEffect, useState } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { Input } from "./Input";

/**
 * 업로드 완료 후 서버에서 내려주는 파일 정보
 *
 * 지금은 UI 표시용으로만 사용
 */
export type UploadedFileInfo = {
  ORIGINAL_FILE_NAME: string;
  UPLOAD_FILE_NAME: string;
};

export type FileInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "name" | "onClick" | "multiple"
> & {
  /**
   * 폼 name (필수)
   */
  name: string;

  /**
   * 안내 문구
   */
  alertText?: string[];

  /**
   * 수정 화면 등에서 기존 파일 표시용
   */
  initialFile?: UploadedFileInfo | null;

  /**
   * 나중에 실제 업로드 연결 시 사용
   */
  callback?: (uploaded: any) => void;

  /**
   * 화면만 확인할 때 버튼 클릭 커스텀 용도
   */
  onAddClick?: () => void;

  /**
   * 화면만 확인할 때 삭제 클릭 커스텀 용도
   */
  onClearClick?: () => void;

  /**
   * 버튼 아이콘/텍스트 커스텀 필요 시 확장 가능
   */
  addButtonContent?: ReactNode;
  clearButtonContent?: ReactNode;
};

/**
 * 공통 FileInput 컴포넌트 (UI 전용 임시 버전)
 *
 * 현재 단계에서는
 * - 화면 구성
 * - 스타일 확인
 * 만 목적으로 사용한다.
 *
 * 실제 업로드/다운로드 로직은 개발자 쪽 연결 후 확장한다.
 */
export function FileInput({
  name,
  alertText = [],
  initialFile = null,
  onAddClick,
  onClearClick,
  addButtonContent,
  clearButtonContent,
}: FileInputProps) {
  const [fileName, setFileName] = useState(initialFile?.ORIGINAL_FILE_NAME ?? "");

  useEffect(() => {
    setFileName(initialFile?.ORIGINAL_FILE_NAME ?? "");
  }, [initialFile]);

  const handleFileAddClick = () => {
    if (typeof onAddClick === "function") {
      onAddClick();
      return;
    }

    // UI 확인용 임시 처리
    setFileName((prev) => prev || "sample-file.pdf");
  };

  const handleFileClearClick = () => {
    setFileName("");

    if (typeof onClearClick === "function") {
      onClearClick();
    }
  };

  return (
    <>
      <div className="input-group input-group-sm">
        <Input
          name={name}
          readOnly
          value={fileName}
          placeholder="파일을 선택하세요"
        />

        <button
          type="button"
          className="btn btn-outline-secondary btn-icon"
          id={`${name}-btn-file-add`}
          onClick={handleFileAddClick}
          aria-label="파일 추가"
          title="파일 추가"
        >
          {addButtonContent ?? <i className="fa fa-search" />}
        </button>

        <button
          type="button"
          className="btn btn-outline-secondary btn-icon"
          id={`${name}-btn-file-clear`}
          onClick={handleFileClearClick}
          aria-label="파일 삭제"
          title="파일 삭제"
        >
          {clearButtonContent ?? <i className="fa fa-trash-o"></i>}
        </button>
      </div>

      {alertText.map((msg, idx) => (
        <p className="alert-box nobox" key={`${name}-alert-${idx}`}>
          <i className="fa fa-info-circle" /> {msg}
        </p>
      ))}
    </>
  );
}