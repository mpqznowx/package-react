import PageTitleBar, {
  type PageTitleBarAction,
} from "@shared/ui/PageTitleBar/PageTitleBar";

type SettingsPageProps = {
  title: string;
};

export default function SettingsPage({ title }: SettingsPageProps) {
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
    </div>
  );
}