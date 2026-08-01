import { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
}

export default function Input({
  label,
  icon,
  className = "",
  ...props
}: Props) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm font-medium text-slate-700">
          {label}
        </label>
      )}

      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            {icon}
          </div>
        )}

        <input
          {...props}
          className={`
            w-full
            rounded-xl
            border
            border-slate-300
            bg-white
            py-3
            pl-12
            pr-4
            text-black
            placeholder:text-gray-500
            caret-black
            outline-none
            transition-all
            duration-200
            focus:border-teal-500
            focus:ring-4
            focus:ring-teal-100
            ${className}
          `}
        />
      </div>
    </div>
  );
}