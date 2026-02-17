export default function AuthCard({ children }) {
  return (
    <div className="w-full max-w-md rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-8 shadow-lg">
      {children}
    </div>
  );
}
