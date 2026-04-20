import { Link } from "react-router-dom";
import PageTitleBar, {
  type PageTitleBarAction,
} from "@shared/ui/PageTitleBar/PageTitleBar";
import { Button, ButtonGroup } from "@shared/ui/Button";

type UsersPageProps = {
  title: string;
};

export default function UsersPage({ title }: UsersPageProps) {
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
    {
      label: "사용자관리",
      variant: "type",
      to: "/users",
    },
  ];

  return (
    <div>
      <PageTitleBar title={title} actions={actions} />

      <div className="container-fluid mt-3">
        <div className="s-title">기본 버튼</div>
        <Button onClick={() => console.log("조회")}>조회</Button>
        <Button variant="type" onClick={() => console.log("목록")}>
          목록
        </Button>
        <Button variant="type02" onClick={() => console.log("확정")}>
          확정
        </Button>

        <div className="s-title">내부 페이지 이동 버튼</div>
        <Button as={Link} to="/users" variant="type">
          Users로 이동
        </Button>

        <div className="s-title">외부 이동 링크</div>
        <Button
          as="a"
          href="https://naver.com"
          target="_blank"
          rel="noreferrer"
          variant="type"
        >
          외부 링크
        </Button>

        <div className="s-title">disabled 처리</div>
        <Button disabled>저장 불가</Button>
        <Button as="a" href="#none" disabled>
          (a태그) disabled
        </Button>
        <Button as={Link} to="/users" disabled>
          (Link) disabled
        </Button>

        <div className="s-title">작은 버튼</div>
        <Button size="small">작은 버튼</Button>
        <Button size="small" variant="type02">
          작은 강조
        </Button>

        <div className="s-title">버튼 그룹</div>
        <ButtonGroup ariaLabel="Basic example">
          <Button>Left</Button>
          <Button>Middle</Button>
          <Button>Right</Button>
        </ButtonGroup>
      </div>
    </div>
  );
}