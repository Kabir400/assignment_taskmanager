export default function Loader() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="flex flex-col items-center space-y-4">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600 dark:border-gray-700 dark:border-t-blue-400"></div>
        <p className="text-sm text-gray-600 dark:text-gray-400">Loading tasks...</p>
      </div>
    </div>
  );
}
