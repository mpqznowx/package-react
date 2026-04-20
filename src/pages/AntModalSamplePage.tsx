import { useState } from "react";
import { Modal } from "antd";
import PageTitleBar, {
  type PageTitleBarAction,
} from "@shared/ui/PageTitleBar/PageTitleBar";
import { Button } from "@shared/ui/Button";

type AntModalSamplePageProps = {
  title: string;
};

export default function AntModalSamplePage({ title }: AntModalSamplePageProps) {
  /**
   * 기본 모달 열림 상태
   */
  const [isBasicOpen, setIsBasicOpen] = useState(false);

  /**
   * 확인용 모달 열림 상태
   */
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  /**
   * PageTitleBar 우측 버튼
   */
  const actions: PageTitleBarAction[] = [
    {
      label: "기본 모달",
      onClick: () => setIsBasicOpen(true),
    },
    {
      label: "확인 모달",
      variant: "type",
      onClick: () => setIsConfirmOpen(true),
    },
  ];

  return (
    <>
      <PageTitleBar title={title} actions={actions} />

      <div className="content-box">
        <div className="form-row">
          <div className="col-md-12">
            <div className="form-group form-custom">
              <label>Ant Modal 샘플</label>

              <div className="row align-items-center mx-0">
                <div className="col-md-12 px-0">
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <Button onClick={() => setIsBasicOpen(true)}>
                      기본 모달 열기
                    </Button>

                    <Button
                      variant="type"
                      onClick={() => setIsConfirmOpen(true)}
                    >
                      확인 모달 열기
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================
          1) 기본 모달
         ========================= */}
      <Modal
        title="기본 모달"
        open={isBasicOpen}
        onOk={() => setIsBasicOpen(false)}
        onCancel={() => setIsBasicOpen(false)}
        okText="확인"
        cancelText="취소"
        className="custom-modal">
        <p className="body-title">
          <i className="fa fa-info-circle"></i>처리 중 오류가 발생하였습니다.
          관리자에게 문의 하시기 바랍니다.
        </p>
        <ul>
          <li>
            <strong>Name :</strong>솔루티스
          </li>
          <li>
            <strong>Email :</strong>sm@solutis.co.kr
          </li>
          <li>
            <strong>Tel :</strong>000-000-0000
          </li>
        </ul>
      </Modal>

      {/* =========================
          2) 확인 모달
         ========================= */}
      <Modal
        title="확인 모달"
        open={isConfirmOpen}
        onOk={() => {
          console.log("확인 클릭");
          setIsConfirmOpen(false);
        }}
        onCancel={() => setIsConfirmOpen(false)}
        okText="저장"
        cancelText="닫기"
        className="custom-modal"
      >
        <p>저장 여부를 확인하는 모달 예시입니다.</p>
        <p>여기에 경고 메시지나 사용자 확인 문구를 넣을 수 있습니다.</p>
      </Modal>
    </>
  );
}

/**
 * ============================================================
 * AntModalSamplePage 사용 설명
 * ============================================================
 *
 * 1) 이 페이지는 Ant Design Modal을 테스트하기 위한 샘플 페이지다.
 *
 * 2) 모달 열림/닫힘은 useState(boolean)으로 제어한다.
 *
 *    const [isBasicOpen, setIsBasicOpen] = useState(false);
 *
 * 3) Modal 주요 props
 *
 *    - open       : 모달 열림 여부
 *    - title      : 모달 제목
 *    - onOk       : 확인 버튼 클릭 시 동작
 *    - onCancel   : 닫기/취소 시 동작
 *    - okText     : 확인 버튼 텍스트
 *    - cancelText : 취소 버튼 텍스트
 *
 * 4) 실무에서는
 *    - 상세 정보 팝업
 *    - 저장 확인
 *    - 삭제 확인
 *    - 폼 입력 팝업
 *    등에 활용할 수 있다.
 */
