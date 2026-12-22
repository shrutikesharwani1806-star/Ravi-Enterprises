"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function PasswordInput({
  value,
  onChange,
  placeholder = "Enter password",
  required = true,
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative mt-1.5">
      <input
        type={visible ? "text" : "password"}
        required={required}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        suppressHydrationWarning
        className="w-full rounded-xl border border-white/25 bg-white/10 py-2.5 pl-3.5 pr-11 text-sm text-white placeholder:text-ice-200/45 focus:border-white/60 focus:outline-none"
      />
      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        aria-label={visible ? "Hide password" : "Show password"}
        title={visible ? "Hide password" : "Show password"}
        suppressHydrationWarning
        className="absolute inset-y-0 right-0 flex items-center px-3 text-glacier-200 transition hover:text-white"
      >
        {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
}
