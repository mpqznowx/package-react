import type { TextareaHTMLAttributes } from "react";
import clsx from "clsx";

/**
 * TextareaProps
 *
 * 기본 HTML textarea 속성을 대부분 사용할 수 있다.
 * 단, name은 필수값으로 정의한다.
 */
export type TextareaProps = Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  "name"
> & {
  /**
   * 폼 name (필수)
   */
  name: string;
};

/**
 * 공통 Textarea 컴포넌트 (Bootstrap 5 기준)
 *
 * - 기본 class: form-control
 * - rows 기본값: 5
 */
export function Textarea({
  id,
  name,
  rows = 5,
  className,
  placeholder = "내용을 입력하세요",
  ...rest
}: TextareaProps) {
  /**
   * id 생성 규칙
   *
   * id가 없으면 name을 사용
   */
  const resolvedId = id ?? name;

  return (
    <textarea
      id={resolvedId}
      name={name}
      rows={rows}
      className={clsx("form-control", className)}
      placeholder={placeholder}
      {...rest}
    />
  );
}

/**
 * ============================================================
 * Textarea 사용 방법 예시
 * ============================================================
 *
 * 1️⃣ 기본 사용
 *
 * <Textarea name="content" />
 *
 *
 * 2️⃣ rows 지정
 *
 * <Textarea name="content" rows={3} />
 *
 *
 * 3️⃣ placeholder 변경
 *
 * <Textarea
 *   name="content"
 *   placeholder="내용을 입력해주세요"
 * />
 *
 *
 * 4️⃣ React 상태와 연결 (controlled)
 *
 * const [content, setContent] = useState("");
 *
 * <Textarea
 *   name="content"
 *   value={content}
 *   onChange={(e) => setContent(e.target.value)}
 * />
 *
 *
 * 5️⃣ disabled
 *
 * <Textarea name="content" disabled />
 *
 *
 * 6️⃣ className 확장
 *
 * <Textarea name="content" className="form-control-sm" />
 *
 *
 * 7️⃣ 조회조건 / 입력폼 영역 예시
 *
 * <div className="row">
 *   <div className="col-md-6">
 *     <label className="form-label">내용</label>
 *     <Textarea name="content" />
 *   </div>
 * </div>
 *
 *
 * ============================================================
 * 개발자 인수인계 메모
 * ============================================================
 *
 * 1) Bootstrap 5 form-control 기반 textarea
 *
 * 2) id가 없으면 name으로 자동 설정
 *
 * 3) rows 기본값은 5
 *
 * 4) className으로 크기 및 스타일 확장 가능
 *
 * 5) FormField 컴포넌트와 함께 사용하는 것을 권장
 */