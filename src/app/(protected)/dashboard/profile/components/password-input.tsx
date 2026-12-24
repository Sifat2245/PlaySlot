import { useState, type ComponentProps } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function PasswordInput({
  label,
  ...props
}: ComponentProps<"input"> & { label: string }) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;
  return (
    <div>
      <label htmlFor={props.name}>{label}</label>
      <div className="relative mt-2">
        <input
          {...props}
          id={props.name}
          type={visible ? "text" : "password"}
          className="w-full !pr-12"
        />
        <button
          type="button"
          aria-label={(visible ? "Hide " : "Show ") + label.toLowerCase()}
          aria-pressed={visible}
          className="absolute right-1 top-1/2 -translate-y-1/2 grid place-items-center size-10 rounded-md text-slate-600 hover:bg-slate-100"
          onClick={() => setVisible((v) => !v)}
        >
          <Icon size={18} />
        </button>
      </div>
    </div>
  );
}
