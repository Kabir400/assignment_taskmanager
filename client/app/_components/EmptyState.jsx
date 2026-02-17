export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <svg
        className="h-24 w-24 text-gray-300 dark:text-gray-600"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
        />
      </svg>
      <h3 className="mt-4 text-lg font-medium text-gray-800 dark:text-gray-200">
        No tasks found
      </h3>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
        Get started by creating your first task
      </p>
    </div>
  );
}
