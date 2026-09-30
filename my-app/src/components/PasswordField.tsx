import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface PasswordFieldProps {
  id: string;
  label: string;
  value: string;
  autoComplete: string;
  error?: string;
  onChange: (value: string) => void;
}

export default function PasswordField({
  id,
  label,
  value,
  autoComplete,
  error,
  onChange,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-xs font-mono font-bold text-[#385244] uppercase tracking-wider"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          value={value}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => onChange(event.target.value)}
          className={`w-full bg-white border-2 rounded-xl px-4 py-2.5 pr-11 text-xs text-[#203028] placeholder:text-[#748c7d] transition-all focus:outline-none ${
            error
              ? "border-[#ef4444] focus:border-[#b91c1c]"
              : "border-[#4e9b7c]/35 focus:border-[#34735a]"
          }`}
        />
        <button
          type="button"
          aria-label={
            visible
              ? `Sembunyikan ${label.toLowerCase()}`
              : `Tampilkan ${label.toLowerCase()}`
          }
          onClick={() => setVisible((current) => !current)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#556e60] hover:text-[#203028] p-1 transition-colors cursor-pointer"
        >
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
      {error && (
        <p id={errorId} className="text-xs font-mono text-[#b91c1c] font-medium" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
