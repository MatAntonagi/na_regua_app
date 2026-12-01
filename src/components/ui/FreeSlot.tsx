interface FreeSlotProps {
  onClick: () => void;
}

export function FreeSlot({ onClick }: FreeSlotProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-left border-[1.5px] border-dashed border-border rounded-card p-4 text-caption text-muted hover:bg-surface focus-visible:outline-2 focus-visible:outline-ink hover:cursor-pointer"
    >
      Horário Livre
    </button>
  );
}
