import { GoogleIcon, GithubIcon } from "./Icons";

export default function SocialLogin() {
  return (
    <div className="space-y-4">
      {/* Buttons Grid */}

      <div className="grid grid-cols-2 gap-4">
        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-lg bg-white/10 p-3 text-sm font-medium text-gray-700 transition-all hover:bg-white/20 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500/50 dark:text-gray-200 border border-white/10 shadow-lg backdrop-blur-sm"
        >
          <GoogleIcon className="h-5 w-5 text-red-500" />
          <span className="hidden sm:inline">Google</span>
        </button>
        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-lg bg-white/10 p-3 text-sm font-medium text-gray-700 transition-all hover:bg-white/20 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-purple-500/50 dark:text-gray-200 border border-white/10 shadow-lg backdrop-blur-sm"
        >
          <GithubIcon className="h-5 w-5 text-gray-900 dark:text-white" />
          <span className="hidden sm:inline">GitHub</span>
        </button>
      </div>
    </div>
  );
}
