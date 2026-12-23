import { Monitor, Moon, Sun } from "lucide-react";
import type { ThemePreference } from "../hooks/useTheme";

interface ThemeSwitcherProps {
  preference: ThemePreference;
  onPreferenceChange: (preference: ThemePreference) => void;
}

const options: {
  value: ThemePreference;
  label: string;
  Icon: typeof Sun;
}[] = [
  { value: "light", label: "明亮", Icon: Sun },
  { value: "dark", label: "黑暗", Icon: Moon },
  { value: "system", label: "系統", Icon: Monitor },
];

export function ThemeSwitcher({ preference, onPreferenceChange }: ThemeSwitcherProps) {
  return (
    <div
      role="group"
      aria-label="主題切換"
      className="theme-switcher flex items-center gap-0.5 rounded-xl border border-slate-200 bg-white/80 p-1 shadow-sm"
    >
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          aria-label={`${label}主題`}
          aria-pressed={preference === value}
          title={`${label}主題`}
          onClick={() => onPreferenceChange(value)}
          className={`theme-switcher-option flex size-8 items-center justify-center rounded-lg transition-colors ${
            preference === value
              ? "bg-teal-50 text-teal-700"
              : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          }`}
        >
          <Icon size={16} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
