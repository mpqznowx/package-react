import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div>
      <h1>404</h1>
      <p>페이지를 찾을 수 없어요.</p>
      <Link to="/">대시보드로 가기</Link>
    </div>
  );
}