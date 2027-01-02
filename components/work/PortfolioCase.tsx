import type { CSSProperties, ReactNode } from 'react';
import { MapPin } from 'lucide-react';

// The "My portfolio" case study as real text and separate pictures, built from the Figma
// frames portfolio-section-1, 2 and 3. The flow and the theme logic show the two questions
// the site asks today (the Figma frames still show three).
const PARTS = '/portfolio/parts';

// Shared by the opening and the card about Jenny
const SOFT_GRADIENT = 'linear-gradient(13.76deg, #e6e9fa 5.13%, #f6f6f8 57.58%, #f9f9fb 100%)';

const heading: CSSProperties = { fontFamily: 'var(--font-heading)' };
const plex: CSSProperties = { fontFamily: 'var(--font-body)' };

function Section({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="flex flex-col gap-[16px] scroll-mt-[24px]">
      <h2 className="border-l-4 border-[#475569] pl-[12px] text-[24px] leading-[30px] font-medium tracking-[-0.4px] text-[#0f172a]" style={heading}>{title}</h2>
      {children}
    </section>
  );
}

function Subheading({ children, className = 'text-[#0f172a]' }: { children: ReactNode; className?: string }) {
  return <h3 className={`text-[18px] leading-[28px] tracking-[0.1px] ${className}`} style={heading}>{children}</h3>;
}

function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`bg-[#f0f0f0] p-[20px] lg:p-[24px] ${className}`}>{children}</div>;
}

// Wide content slides sideways on small screens; it can also be reached with the keyboard
function Slide({ label, children, className = '' }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div role="region" aria-label={label} tabIndex={0} className={`-mx-[20px] px-[20px] lg:mx-0 lg:px-0 slide-row xl:pb-0 ${className}`}>
      {children}
    </div>
  );
}

function Bullets({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`list-disc pl-[18px] ${className}`}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

/* ---------- Flow diagram ---------- */

const GREEN = '#047857';
const ORANGE = '#ea580c';
const SLATE = '#475569';

const BOXES = [
  { text: 'Welcome', x: 214, y: 24, w: 76, color: SLATE },
  { text: 'Error/Skip personalization', x: 73, y: 104, w: 168, color: ORANGE },
  { text: 'Start personalization', x: 265, y: 104, w: 139, color: GREEN },
  { text: 'Question 1', x: 471, y: 104, w: 84, color: GREEN },
  { text: 'Question 2', x: 645, y: 104, w: 84, color: GREEN },
  { text: 'Processing and creating', x: 819, y: 104, w: 155, color: GREEN },
  { text: 'Layout 1/Default', x: 706, y: 236, w: 117, color: GREEN },
  { text: 'Layout 2', x: 850, y: 236, w: 129, color: GREEN },
  { text: 'Layout 3', x: 1003, y: 236, w: 118, color: GREEN },
];

const EXITS = [
  { text: 'error', x: 414, w: 47 },
  { text: 'skip/error', x: 565, w: 70 },
  { text: 'skip/error', x: 739, w: 70 },
];

const LINES = [
  'M290 41H325a12 12 0 0 1 12 12V104',
  'M404 121H414M461 121H471M555 121H565M635 121H645M729 121H739M809 121H819',
  'M903 138V164a12 12 0 0 1-12 12H787a12 12 0 0 0-12 12V236',
  'M917 138V236',
  'M934 138V164a12 12 0 0 0 12 12H1050a12 12 0 0 1 12 12V236',
];

const DASHED = ['M442 134V245a12 12 0 0 0 12 12H706', 'M606 134V240a12 12 0 0 0 12 12H706', 'M789 134V236'];

const SWITCHES = [836.5, 991];

function FlowDiagram() {
  return (
    <svg
      viewBox="72 23 1050 282"
      className="block w-[1050px] max-w-none lg:w-full lg:max-w-[1050px] h-auto mx-auto"
      role="img"
      aria-label="Flow: Welcome leads to Start personalization, Question 1, Question 2, then Processing and creating, which opens Layout 1, 2 or 3. Visitors can switch between layouts. Skipping, or an error at any step, leads to Layout 1, the default."
    >
      <g fill="none" stroke={GREEN}>
        {LINES.map((d) => <path key={d} d={d} />)}
        {DASHED.map((d) => <path key={d} d={d} strokeDasharray="4 3" />)}
        <path stroke={ORANGE} d="M214 41H175a12 12 0 0 0-12 12V104M163 138V250a12 12 0 0 0 12 12H706" />
        {SWITCHES.map((x) => (
          <path key={x} d={`M${x + 9.5} 251H${x - 9.5}m4-4l-4 4l4 4M${x - 9.5} 259H${x + 9.5}m-4-4l4 4l-4 4`} />
        ))}
      </g>
      <g textAnchor="middle" fontWeight="500" fontSize="12" fill="#0f172a" style={plex}>
        {BOXES.map(({ text, x, y, w, color }) => (
          <g key={text}>
            <rect x={x + 0.5} y={y + 0.5} width={w - 1} height={33} rx="7.5" fill="#f3f4f6" stroke={color} />
            <text x={x + w / 2} y={y + 21}>{text}</text>
          </g>
        ))}
        {EXITS.map(({ text, x, w }) => (
          <g key={x}>
            <rect x={x + 0.5} y={108.5} width={w - 1} height={25} rx="7.5" fill="#f3f4f6" stroke={GREEN} strokeDasharray="4 3" />
            <text x={x + w / 2} y={124.5} fontSize="10">{text}</text>
          </g>
        ))}
        {SWITCHES.map((x) => (
          <text key={x} fontSize="10" fill="#000">
            <tspan x={x} y={282}>switch</tspan>
            <tspan x={x} y={300}>layouts</tspan>
          </text>
        ))}
      </g>
    </svg>
  );
}

/* ---------- Theme logic wireframes ---------- */

const SCREENS = [
  { title: 'Intro / Welcome', note: 'informational screen', screen: 'Welcome', button: 'Start' },
  { title: 'Question 1 – Emotional tone', note: 'This question captures emotional state, not visual jargon. It sets the tone without asking users to “design”.', screen: 'Q1', button: 'Next' },
  { title: 'Question 2 – Visual energy', note: 'This question is human, and maps well to Calm / Vibrant / Focused without saying it', screen: 'Q2', button: 'Next' },
];

function Wireframe({ title, note, screen, button }: (typeof SCREENS)[number]) {
  return (
    <div className="w-[270px] lg:w-[300px] shrink-0 flex flex-col items-center text-center text-[14px] leading-[20px] text-black">
      <h4 className="font-semibold leading-[21px]">{title}</h4>
      <p className="mt-[4px] min-h-[80px] lg:min-h-[69px]">{note}</p>
      <div aria-hidden="true" className="w-[230px] h-[310px] border border-black p-[12px] flex flex-col text-[12px] leading-[18px] font-medium text-[#333]" style={plex}>
        <p className="text-[14px] leading-[21px] font-semibold text-black" style={{ fontFamily: 'var(--font-inter)' }}>{screen}</p>
        {screen === 'Welcome' ? (
          <p className="mt-[30px]">Let&apos;s personalize your experience</p>
        ) : (
          <ul className="mt-[44px] px-[16px] flex flex-col gap-[32px]">
            {[1, 2, 3].map((n) => (
              <li key={n} className="flex items-center gap-[12px]">
                <span className="size-[4px] rounded-full bg-[#333]" />
                <span className="flex-1 border-t border-dashed border-[#333]" />
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto h-[41px] grid place-items-center bg-[#333] text-white">{button}</div>
        <p className="mt-[10px] mb-[6px] text-[#666]">Skip</p>
      </div>
    </div>
  );
}

/* ---------- Lists ---------- */

const TOOLS = [
  { name: 'Figma make', src: '/kemtai/parts/tool-1.webp' },
  { name: 'Lottie', src: '/kemtai/parts/tool-2.webp' },
  { name: 'ChatGPT', src: '/kemtai/parts/tool-3.webp' },
  { name: 'Gemini', src: `${PARTS}/gemini.webp` },
  { name: 'Cursor', src: `${PARTS}/cursor.webp` },
];

const MOCKUPS = [
  { name: 'mockup-1', width: 369, height: 453, alt: 'Wireframe on white: a grid of four projects, then About and Skills', line: true },
  { name: 'mockup-2', width: 300, height: 511, alt: 'Grey wireframe: large title, photo and a list of selected work' },
  { name: 'mockup-3', width: 300, height: 369, alt: 'Grey wireframe: title above a mosaic of project cards' },
  { name: 'mockup-4', width: 300, height: 369, alt: 'Dark wireframe: title beside a wide picture, with project cards below' },
];

const outfit = 'var(--font-heading)';
const inter = 'var(--font-inter)';
const bricolage = 'var(--font-vibrant)';

// The colors and fonts the live themes use (components/themes, components/motion and app/globals.css).
// Primary: the background first, then text and highlight. Accents: mostly the animations.
const THEMES = [
  {
    name: 'Calm', note: '(Default)', text: 'Clear, balanced, and easy to navigate',
    primary: ['#dbe2fb', '#27325f', '#8a3fd1'],
    accents: ['#808ddb', '#a88cf0', '#f3a9cf', '#ffe3e0'],
    fonts: [['Outfit', 'Light', outfit, 300], ['Outfit', 'Normal', outfit, 400], ['Outfit', 'Medium', outfit, 500], ['Inter', 'Normal', inter, 400]],
  },
  {
    name: 'Vibrant', text: 'More energy and playfulness',
    primary: ['#17153f', '#f4f1fb', '#ff8a66'],
    accents: ['#6870ff', '#b05cf0', '#ec58aa', '#c9401f', '#ffc45c'],
    fonts: [['Bricolage', 'Bold', bricolage, 700], ['Bricolage', 'Medium', bricolage, 500], ['Bricolage', 'Normal', bricolage, 400]],
  },
  {
    name: 'Focused', text: 'Reduced distractions and minimalistic',
    primary: ['#0c0c0c', '#1a1816', '#f3eee7'],
    accents: ['#dba878', '#eec49d'],
    fonts: [['Inter', 'Medium', inter, 500], ['Inter', 'Normal', inter, 400]],
  },
] satisfies { name: string; note?: string; text: string; primary: string[]; accents: string[]; fonts: [string, string, string, number][] }[];

function ThemeCard({ name, note, text, primary, accents, fonts }: { name: string; note?: string; text: string; primary: string[]; accents: string[]; fonts: [string, string, string, number][] }) {
  return (
    <Panel className="flex flex-col gap-[21px]">
      <div>
        <h3 className="text-[24px] leading-[30px] font-medium tracking-[-0.4px] text-[#212121]" style={heading}>
          {name}{note && <span className="text-[18px] leading-none font-normal tracking-[0.1px]"> {note}</span>}
        </h3>
        <p className="mt-[4px] text-[12px] leading-[16px] font-medium text-[#64748b]">{text}</p>
      </div>
      <div className="grid gap-[21px] sm:grid-cols-2 sm:gap-[32px] xl:grid-cols-1 xl:gap-[21px]">
        <div>
          <h4 className="text-[18px] leading-[28px] font-medium tracking-[0.1px] text-[#0f172a]" style={heading}>Colors</h4>
          <div className="mt-[8px] grid grid-cols-2 gap-[20px] text-[14px] leading-[20px] font-medium text-[#64748b]">
            <div>
              <p>Primary</p>
              <div className="mt-[4px] h-[56px] grid grid-cols-2 grid-rows-[34px_22px]">
                {primary.map((color, i) => <span key={i} className={i === 0 ? 'col-span-2' : ''} style={{ background: color }} />)}
              </div>
            </div>
            <div>
              <p>Accents</p>
              <div className="mt-[4px] h-[56px] flex gap-[8px]">
                {accents.map((color) => <span key={color} className="flex-1" style={{ background: color }} />)}
              </div>
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-[18px] leading-[28px] tracking-[0.1px] text-[#0f172a]" style={heading}>Fonts</h4>
          <ul className="mt-[16px] grid grid-cols-2 gap-x-[12px] min-[360px]:gap-x-[16px] gap-y-[20px]">
            {fonts.map(([font, style, fontFamily, fontWeight]) => (
              <li key={font + style} className="flex items-center gap-[10px] lg:gap-[12px]" style={{ fontFamily, fontWeight }}>
                <span aria-hidden="true" className="shrink-0 w-[46px] h-[56px] min-[360px]:w-[64px] min-[360px]:h-[64px] lg:w-[72px] grid place-items-center bg-white text-[24px] text-[#0f172a]">Aa</span>
                <span className="text-[16px] leading-[22px] text-[#0f172a]">
                  {font}
                  <span className="block text-[14px] leading-[20px] text-[#64748b] whitespace-nowrap">{style}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Panel>
  );
}

const CHAMELEON = 'I believe a Product Designer should be a chameleon. To be able to execute strict minimalism as well as expressive storytelling. These themes allow me to showcase that range, balancing the logic of UX with the joy of visual design.';

/* ---------- Page ---------- */

export default function PortfolioCase() {
  return (
    <article className="w-full max-w-[1440px] px-[20px] lg:px-[120px] text-[#4b5563]" style={{ fontFamily: inter }}>

      {/* Opening */}
      <header
        className="relative overflow-hidden -mx-[20px] lg:mx-0 h-[300px] sm:h-[400px] lg:h-auto lg:aspect-[1360/560] grid place-items-center"
        style={{ backgroundImage: SOFT_GRADIENT }}
      >
        <img
          src={`${PARTS}/glow.svg`}
          alt=""
          className="absolute max-w-none left-[-27.3%] top-[-61%] w-[181%] h-[274.6%]"
        />
        <h1 className="relative text-[42px] lg:text-[52px] leading-none font-light tracking-[-0.8px] text-[#64748b]" style={heading}>My portfolio</h1>
      </header>

      <div className="mt-[40px] flex flex-col gap-[40px]">
        <Section title="About this project">
          <div className="text-[16px] leading-[24px] font-medium flex flex-col gap-[12px]">
            <p>
              This portfolio was my opportunity to build something personal and intentionally different.<br />
              So, with the help and blessing of ChatGPT, Claude, and Gemini, and with a little bit of “F**k it, Yehie Beseder”, I decided to simply just go for it.
            </p>
            <p>The result is a living portfolio that adapts itself to whoever visits it. It shifts tone, color, rhythm, and attitude based on the user’s preferences.</p>
            <p>Beyond creating a unique experience, I wanted to challenge myself. This project became a place to test all the skills I’ve gathered throughout the years, explore how far today’s tools and technologies can go, and eventually attempt to vibe-code and develop the whole thing myself. It is both a design experiment and a personal R&amp;D playground.</p>
            <p>In this project I use my User Persona as the “About Me”, allowing the personal story behind the designer to anchor the creative direction of the project.</p>
          </div>
        </Section>

        <div className="grid gap-[40px] lg:grid-cols-2 lg:gap-[20px]">
          <Section title="The problem">
            <Panel className="flex-1 text-[14px] leading-[1.5]">
              <p>Designers often face a paradox when creating their own portfolio. It needs to showcase craft and personality, but it must also stay functional, fast, and easy to update. Many portfolios fall into one of two traps:</p>
              <Bullets items={['Overly artistic but impractical', 'Overly standard and forgettable']} />
              <p className="mt-[21px]">I wanted something in between: expressive, but usable. Innovative without being too much.</p>
            </Panel>
          </Section>
          <Section title="The solution">
            <Panel className="flex-1 text-[14px] leading-[1.5]">
              <p>I created a modular, theme-driven system with reusable components and token-based styling.</p>
              <p>The solution includes:</p>
              <Bullets items={[
                'A short onboarding flow that captures the visitor’s visual taste',
                'Theme-driven variable sets that transform the look and feel',
                'A clean structure for case studies, adaptable layouts, and scalable UI foundations',
                'A friendly, honest tone that stays professional while reflecting personality',
              ]} />
              <p className="mt-[21px]">This approach creates differentiation without sacrificing clarity.</p>
            </Panel>
          </Section>
        </div>

        {/* The About link on the home page opens this section */}
        <Section title="The designer behind the portfolio" id="designer-section">
          <div className="grid gap-[20px] xl:grid-cols-[364px_1fr]">
            <div className="flex flex-col sm:flex-row xl:flex-col" style={{ backgroundImage: SOFT_GRADIENT }}>
              <img
                src={`${PARTS}/jenny.webp`}
                width={700}
                height={496}
                alt="Jenny, smiling, with curly hair and a yellow cardigan"
                loading="lazy"
                className="w-full aspect-[5/4] sm:w-1/2 sm:aspect-[4/3] xl:w-full xl:aspect-auto xl:flex-1 xl:min-h-0 xl:basis-[360px] object-cover"
              />
              <div className="flex flex-col justify-center p-[24px] sm:flex-1 sm:p-[40px] xl:flex-none xl:p-[24px]">
                <h3 className="text-[28px] leading-[34px] sm:text-[36px] sm:leading-[42px] xl:text-[28px] xl:leading-[34px] font-medium tracking-[-0.5px] text-[#0f172a]" style={heading}>
                  Jenny <br />Vainshtein Elkayam
                </h3>
                <p className="mt-[12px] text-[16px] leading-[24px] font-medium">Product designer</p>
                <p className="mt-[4px] flex items-center gap-[6px] text-[16px] leading-[24px] text-[#64748b]">
                  <MapPin aria-hidden="true" className="size-[16px]" />
                  Israel
                </p>
              </div>
            </div>
            <div className="grid gap-[20px] sm:grid-cols-2 text-[14px] leading-[1.5]">
              <Panel className="sm:col-span-2">
                <Subheading className="">About</Subheading>
                <div className="mt-[12px]">
                  <p>I’m a wife, a mother of two boys, I love hiking and traveling, and I love coffee(!). I’m also an optimist, a thinker, and a dreamer.</p>
                  <p>I’m passionate about art and design and inspired by simple and beautiful experiences.</p>
                  <p>My career has been a diverse journey through both the casual gaming and medical device industries, which is a rather unique combination. This background made me versatile, flexible, and open-minded. I also had the privilege of co-founding and developing a mobile game. It was a wild journey that taught me a lot about myself and my abilities.</p>
                  <p>I try not to take myself too seriously, I’m a fast learner and genuinely care about what I do.</p>
                </div>
              </Panel>
              <Panel>
                <Subheading className="">Superpowers</Subheading>
                <Bullets className="mt-[12px]" items={[
                  'I’m an autodidact who genuinely enjoys learning new things',
                  'I explore, experiment, and adapt quickly to new tools or challenges',
                  'I communicate well and love collaborating with people',
                  'I have a strong can-do attitude and don’t get intimidated that fast',
                ]} />
              </Panel>
              <Panel>
                <Subheading className="">Frustrations</Subheading>
                <Bullets className="mt-[12px]" items={[
                  'I like being on top of everything… sometimes too much',
                  'I often feel that I can do everything, but occasionally need to remind myself to let things go',
                  'It can be hard for me when processes get messy or overly complicated',
                  'Juggling life and work',
                ]} />
              </Panel>
            </div>
          </div>
        </Section>

        <Section title="Structure & DSM">
          <Subheading>Flow</Subheading>
          <Panel>
            <Slide label="Flow diagram">
              <FlowDiagram />
            </Slide>
            <p className="mt-[16px] text-[14px] leading-[1.5] text-[#64748b]">**Additional Fallback - If personalization fails technically: Default Layout + message</p>
          </Panel>

          <div className="mt-[8px]"><Subheading>Theme logic</Subheading></div>
          <Panel>
            <p className="text-[16px] leading-[24px] font-medium">Each answer influences layout density, color intensity, and motion. Skipped questions default to the Calm theme, ensuring a consistent and accessible experience even without personalization.</p>
            <Slide label="Onboarding wireframes" className="mt-[20px]">
              <div className="w-max lg:w-full flex gap-[20px] lg:justify-around">
                {SCREENS.map((screen) => <Wireframe key={screen.title} {...screen} />)}
              </div>
            </Slide>
          </Panel>

          <div className="mt-[8px] grid gap-[24px] lg:grid-cols-2 lg:gap-[16px]">
            <div className="flex flex-col gap-[16px]">
              <Subheading>Design system</Subheading>
              <Panel className="flex-1 text-[16px] leading-[24px]">
                <p>Since my goal was to eventually vibe-code the portfolio, the design system had to be implementation-ready from the start.</p>
                <ul className="list-disc pl-[24px]">
                  <li>I chose to start with Flowbite’s DSM as a base.</li>
                  <li>Created reusable components for cards, sections, and case study/showcase blocks.</li>
                  <li>
                    Theme-based tokens controlling:
                    <ul>
                      {['Color', 'Typography', 'Spacing & radius', 'Visual accents and imagery'].map((token) => <li key={token} className="list-none">- {token}</li>)}
                    </ul>
                  </li>
                </ul>
              </Panel>
            </div>
            <div className="flex flex-col gap-[16px]">
              <Subheading>Tools</Subheading>
              <Panel className="flex-1">
                <ul className="h-full grid grid-cols-2 gap-[16px] lg:flex lg:flex-col lg:justify-between lg:gap-[8px] text-[12px] leading-[16px] font-medium text-[#0f172a]">
                  <li className="flex items-center gap-[6px]">
                    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
                      <rect width="22" height="22" rx="4" />
                      <path fill="#df5b32" d="M11.32 3.78H8.86a2.53 2.53 0 0 0 0 5.06h2.46z" />
                      <path fill="#ec7a69" d="M11.32 3.78h2.44a2.53 2.53 0 0 1 0 5.06h-2.44z" />
                      <path fill="#975ef6" d="M11.32 8.8H8.86a2.53 2.53 0 0 0 0 5.06h2.46z" />
                      <circle fill="#57b9f8" cx="13.78" cy="11.33" r="2.5" />
                      <path fill="#5ecc89" d="M11.32 13.76H8.86a2.53 2.53 0 1 0 2.46 2.53z" />
                    </svg>
                    Figma
                  </li>
                  {TOOLS.map(({ name, src }) => (
                    <li key={name} className="flex items-center gap-[6px]">
                      <img src={src} width={22} height={22} alt="" loading="lazy" className="size-[22px] rounded-[4px] object-cover" />
                      {name}
                    </li>
                  ))}
                </ul>
              </Panel>
            </div>
          </div>
        </Section>

        <Section title="Mockups and inspiration">
          <p className="text-[16px] leading-[24px] font-medium">I started with simple gray mockups to explore different layouts before adding any color. Alongside them, I collected designs I love, from soft gradients to dark layouts and bold type. Together they helped me shape three themes that feel different but still belong to the same portfolio.</p>
          <Slide label="Mockups">
            <div className="w-[1100px] lg:w-full flex items-start justify-between gap-[2%]">
              {MOCKUPS.map(({ name, width, height, alt, line }) => (
                <img
                  key={name}
                  src={`${PARTS}/${name}.webp`}
                  width={width}
                  height={height}
                  alt={alt}
                  loading="lazy"
                  className={`min-w-0 h-auto object-cover ${line ? 'border border-black/30' : ''}`}
                  style={{ flex: `${width} 1 0`, aspectRatio: `${width}/${height}` }}
                />
              ))}
            </div>
          </Slide>
          <img
            src={`${PARTS}/inspiration.webp`}
            srcSet={`${PARTS}/inspiration-small.webp 900w, ${PARTS}/inspiration.webp 1743w`}
            sizes="(min-width: 1440px) 1200px, 100vw"
            width={1360}
            height={832}
            alt="Inspiration board: portfolio and brand designs with soft gradients, dark layouts and bold type"
            loading="lazy"
            className="w-full h-auto aspect-[1360/832] object-cover"
          />
        </Section>

        <Section title="Theme selection">
          <p className="text-[16px] leading-[24px] font-medium">{CHAMELEON}</p>
          <div className="grid gap-[20px] xl:grid-cols-3">
            {THEMES.map((theme) => <ThemeCard key={theme.name} {...theme} />)}
          </div>
        </Section>

        <Section title="Summary & Key learnings">
          <div className="text-[16px] leading-[24px] font-medium flex flex-col gap-[12px]">
            <p>I approached this project to challenge myself and explore how far today&apos;s tools can go. As a designer used to &quot;pixel-perfect&quot; control, the transition to development—specifically deployment—was the hardest.</p>
            <p>I am an autodidact who loves learning, but the deployment phase tested that limit. Moving from a controlled design system to a live React environment was messy. It wasn&apos;t just about writing code; it was about debugging, fixing errors, and the friction between design intent and browser reality. It showed me that while AI gives you a head start, getting it across the finish line still takes patience and plain old stubbornness :)</p>
          </div>
        </Section>
      </div>
    </article>
  );
}
