import LoginPage from "./auth/login/page";
import SuccessPage from "./auth/success/page";
import DashboardPage from "./dashboard/page";

export default function Home() {
  return (
    <>
      <DashboardPage />
      <LoginPage />
      <SuccessPage />
    </>
  );
}
