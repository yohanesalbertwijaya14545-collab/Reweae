// Tema terang/gelap. Pilihan disimpan di localStorage dan dipasang ke <html data-theme="...">;
// warna untuk tiap tema diatur di globals.css.

import { useEffect, useState } from "react";
import { readText, STORAGE_KEYS, writeText } from "@/lib/storage";

function applyTheme(dark: boolean) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

export function useTheme() {
  const [darkMode, setDarkMode] = useState(false);

  // Saat pertama tampil, pakai tema yang tersimpan.
  useEffect(() => {
    const enabled = readText(STORAGE_KEYS.theme) === "dark";
    setDarkMode(enabled);
    applyTheme(enabled);
  }, []);

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    applyTheme(next);
    writeText(STORAGE_KEYS.theme, next ? "dark" : "light");
  };

  return { darkMode, toggleTheme };
}
