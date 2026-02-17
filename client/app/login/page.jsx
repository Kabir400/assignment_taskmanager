import Header from "./_components/Header";
import LoginForm from "./_components/LoginForm";
import AuthCard from "./_components/AuthCard";

export const metadata = {
  title: "Login | Task Manager",
  description: "Securely log in to your Task Manager account.",
};

// Using default export for the page
export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950 px-4">
      <AuthCard>
        <Header />
        <LoginForm />
      </AuthCard>
    </div>
  );
}
