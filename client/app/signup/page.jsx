import Header from "./_components/Header";
import SignupForm from "./_components/SignupForm";
import AuthCard from "./_components/AuthCard";

export const metadata = {
  title: "Sign Up | Task Manager",
  description: "Create your Task Manager account.",
};

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950 px-4">
      <AuthCard>
        <Header />
        <SignupForm />
      </AuthCard>
    </div>
  );
}
