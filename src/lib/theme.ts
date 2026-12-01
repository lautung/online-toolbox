export const themeStorageKey = "toolbox:theme";
export const themeInitScript =
  '(function(){try{var t=localStorage.getItem("toolbox:theme");if(t==="dark")document.documentElement.setAttribute("data-theme","dark")}catch(e){}})()';

export type Theme = "light" | "dark";

export function parseTheme(value: string | null): Theme {
  return value === "dark" ? "dark" : "light";
}
