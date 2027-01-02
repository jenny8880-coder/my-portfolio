// Small line drawings on the question cards
export type ArtName = 'coffee' | 'zone' | 'spark' | 'calm' | 'vibrant' | 'focused';

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, vectorEffect: 'non-scaling-stroke', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const ART: Record<ArtName, React.ReactNode> = {
  coffee: (
    <>
      <path {...line} d="M22 44h42v14a18 18 0 0 1-18 18h-6a18 18 0 0 1-18-18z" />
      <path {...line} d="M64 49h5a8 8 0 0 1 0 16h-6" />
      <path {...line} d="M16 84h54" />
      <path {...line} d="M34 34c-5-6 5-10 0-17" />
      <path {...line} d="M50 34c-5-6 5-10 0-17" />
    </>
  ),
  zone: (
    <>
      <circle {...line} cx="48" cy="50" r="34" />
      <circle {...line} cx="48" cy="50" r="21" />
      <circle {...line} cx="48" cy="50" r="8" />
      <path {...line} d="M48 50V8" />
    </>
  ),
  spark: (
    <>
      <path {...line} d="M14 50c10-16 22-24 34-24s24 8 34 24c-10 16-22 24-34 24s-24-8-34-24z" />
      <circle {...line} cx="48" cy="50" r="11" />
      <path {...line} d="M48 14V6M24 20l-5-7M72 20l5-7" />
    </>
  ),
  calm: (
    <>
      <circle {...line} cx="60" cy="34" r="12" />
      <path {...line} d="M8 62 30 34l16 20 10-10 32 26" />
      <path {...line} d="M10 76c9-5 17 5 26 0s17 5 26 0 17 5 26 0" />
      <path {...line} d="M22 87c9-5 17 5 26 0s17 5 26 0" />
    </>
  ),
  vibrant: (
    // A ribbon from the theme
    <path {...line} d="M84 26H36a8 8 0 0 0 0 16H60a24 24 0 0 1 0 48H12M84 18H36a16 16 0 0 0 0 32H60a16 16 0 0 1 0 32H12M84 10H36a24 24 0 0 0 0 48H60a8 8 0 0 1 0 16H12" />
  ),
  focused: (
    <>
      <path {...line} d="M48 10 82 30v40L48 90 14 70V30z" />
      <path {...line} d="M14 30l34 20 34-20M48 50v40" />
      <path {...line} d="M25 46v23M36 52v24" />
    </>
  ),
};

export default function OptionArt({ name }: { name: ArtName }) {
  return (
    <svg viewBox="0 0 96 96" className="size-full overflow-visible" aria-hidden="true">
      {ART[name]}
    </svg>
  );
}
