export default function TestTailwind() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-purple-100 dark:bg-purple-900">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-purple-600 dark:text-purple-400">
          Tailwind is Working! 🎉
        </h1>
        <p className="mt-4 text-gray-600 dark:text-gray-300">
          If you can see this with colors, Tailwind is configured correctly.
        </p>
        <button className="mt-4 px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600">
          Test Button
        </button>
      </div>
    </div>
  );
}
