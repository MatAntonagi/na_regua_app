interface SwitchProps {
  active: boolean;
  onToggle: () => void;
  label?: string;
}

export default function Switch({ active, onToggle, label }: SwitchProps) {
  return (
    <button
      role="switch"
      type="button"
      aria-checked={active}
      aria-label={label}
      onClick={onToggle}
      className={`w-11 h-6 rounded-full relative transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-ink ${active ? "bg-active" : "bg-switch-off"}`}
    >
      <div
        className={` absolute w-5 h-5 bg-white shadow-md top-0.5 rounded-full transition-all duration-200 ease-out ${active ? "left-5.5" : "left-0.5"} `}
      />
    </button>
  );
}
