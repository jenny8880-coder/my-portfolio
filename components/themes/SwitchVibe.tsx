import { type ThemeId } from '@/lib/context/personalization-context';

export type SwitchHandler = (event: React.MouseEvent<HTMLElement>) => void;

const ORDER: ThemeId[] = ['calm', 'vibrant', 'focused'];

// Three dots for the three vibes. The long one is the vibe you are in.
export default function SwitchVibe({ theme, label, onSwitchVibe, className = '' }: {
  theme: ThemeId;
  label: string;
  onSwitchVibe: SwitchHandler;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onSwitchVibe}
      className={`group h-[44px] px-[16px] rounded-full inline-flex items-center gap-[10px] text-[15px] font-medium whitespace-nowrap cursor-pointer transition-colors ${className}`}
    >
      <span className="flex gap-[4px]" aria-hidden="true">
        {ORDER.map((id) => (
          <span
            key={id}
            className={`h-[6px] rounded-full bg-current transition-all duration-300 ${id === theme ? 'w-[16px] group-hover:w-[6px]' : 'w-[6px] opacity-45'}`}
          />
        ))}
      </span>
      {label}
    </button>
  );
}
