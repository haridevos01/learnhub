import { useTheme } from "../context/ThemeContext";

export default function Settings() {
  const { state, dispatch, toggleDark } = useTheme();

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow p-4 hover:shadow-lg transition">
      <h1 className="text-2xl font-semibold dark:text-white">Settings</h1>

      <div className="mt-4 p-3 bg-white dark:bg-gray-800 rounded shadow">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium dark:text-white">Theme</div>
            <div className="text-sm text-gray-500 dark:text-gray-300">
              Current : {state.theme}
            </div>
          </div>

          <div>
            <button
              onClick={() => dispatch({ type: "TOGGLE" })}
              className="px-3 py-1 bg-indigo-600 text-white rounded mr-2"
            >
              Toggle via reducer
            </button>

            <button
              onClick={toggleDark}
              className="px-3 py-1 bg-gray-200 dark:bg-gray-700 dark:text-white rounded"
            >
              Toggle via hook
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
