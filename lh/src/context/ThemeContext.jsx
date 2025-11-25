import React, { createContext, useReducer, useContext, useEffect } from "react";
import useDarkMode from "../hooks/useDarkMode";

const ThemeContext = createContext();

const initial = { theme: "light" };

function reducer(state, action) {
  switch (action.type) {
    case "TOGGLE":
      return { ...state, theme: state.theme === "light" ? "dark" : "light" };
    case "SET":
      return { ...state, theme: action.payload };
    default:
      return state;
  }
}

export function ThemeProvider({ children }) {
  const [store, dispatch] = useReducer(reducer, initial);

  const [isDark, toggleDark, setIsDark] = useDarkMode(store.theme === "dark");

  useEffect(() => {
    const targetTheme = isDark ? "dark" : "light";

    if (store.theme !== targetTheme) {
      dispatch({ type: "SET", payload: targetTheme });
    }

    // ⭐ Correct Tailwind dark mode activation ⭐
    if (targetTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark, store.theme]);

  return (
    <ThemeContext.Provider
      value={{ state: store, dispatch, toggleDark, setIsDark }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
