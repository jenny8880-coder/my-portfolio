import type { ReactNode } from 'react';
import { poppins } from './poppins';

// The Selected work page as real text and separate pictures, built from the Figma frames
// 1 to 7 (1215px wide). On large screens one Figma pixel is var(--u), so the pictures keep
// their places while the window changes. On phones everything is one column.

const APP_STORE = 'https://apps.apple.com/il/app/monsters-island-pop/id6472713669';
const GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id=com.KVGames.MonstersIslandPopProd';

// Pixel size of each picture, so the browser can reserve its space
const SIZES = {
  'legit-hero': [2430, 1290],
  'legit-dashboards': [2008, 1314],
  'legit-onboarding': [2014, 1346],
  'legit-form': [2154, 1450],
  'game-cover': [2430, 3084],
  'game-sea': [2430, 248],
  'furry': [523, 549],
  'libi': [644, 646],
  'nico': [614, 616],
  'popup-1': [544, 786],
  'popup-2': [510, 656],
  'popup-3': [510, 534],
  'popup-4': [348, 352],
  'leaves-left': [470, 492],
  'leaves-right': [316, 450],
  'game-1': [690, 1446],
  'game-2': [694, 1446],
  'game-3': [690, 1448],
  'bubble-1': [210, 233],
  'bubble-2': [238, 233],
  'bubble-3': [256, 233],
  'bubble-4': [294, 233],
  'bubble-5': [220, 233],
  'bubble-6': [262, 233],
  'bubble-7': [252, 233],
  'bubble-8': [268, 233],
  'bubble-9': [224, 233],
  'candy-logo': [784, 724],
  'candy-1': [468, 892],
  'candy-2': [468, 892],
  'candy-3': [468, 892],
  'candy-4': [468, 892],
  'candy-5': [468, 892],
  'candy-6': [468, 892],
  'candy-7': [468, 892],
  'fring-1': [2430, 1626],
  'fring-2': [2430, 1628],
  'tools-legit': [149, 44],
  'tools-game': [327, 44],
  'tools-candy': [157, 42],
  'tools-fring': [99, 42],
} as const;

type PictureName = keyof typeof SIZES;

// `small` is for the pictures that also have a 1100px wide copy for phones
function Picture({ name, alt = '', className = 'w-full', eager = false, small = false }: {
  name: PictureName;
  alt?: string;
  className?: string;
  eager?: boolean;
  small?: boolean;
}) {
  const [width, height] = SIZES[name];
  const file = `/selected/parts/${name}`;
  return (
    <img
      loading={eager ? 'eager' : 'lazy'}
      sizes={small ? '(min-width: 1440px) 1200px, 100vw' : undefined}
      srcSet={small ? `${file}-small.webp 1100w, ${file}.webp ${width}w` : undefined}
      src={`${file}.webp`}
      width={width}
      height={height}
      alt={alt}
      className={`max-w-none ${/(^|\s)h-/.test(className) ? '' : 'h-auto'} ${className}`}
    />
  );
}

function Tools({ name, tools }: { name: PictureName; tools: string }) {
  return (
    <div className="mt-[8px] flex items-center gap-[10px]">
      <span className="font-semibold">Tools:</span>
      <Picture name={name} alt={tools} className="h-[22px] w-auto" />
    </div>
  );
}

const body = 'text-[16px] leading-[1.5] lg:text-[14px] min-[87.5rem]:text-[16px]';

function GameHeading({ children }: { children: ReactNode }) {
  return <h3 className="text-[22px] lg:text-[24px] leading-[1.5] font-semibold">{children}</h3>;
}

const MONSTERS = [
  { image: 'furry', name: 'Furry', kind: 'The Fire monster', alt: 'Furry, a pink monster with green horns holding a ball of fire', width: 'w-[81%]' },
  { image: 'libi', name: 'Libi', kind: 'Color bomb monster', alt: 'Libi, a yellow winged monster with a red bow holding a rainbow ball', width: 'w-full' },
  { image: 'nico', name: 'Nico', kind: 'The ice monster', alt: 'Nico, a turquoise monster with eyes on stalks holding an ice ball', width: 'w-[95%]' },
] as const;

const POPUPS = [
  { image: 'popup-1', alt: 'Empty game pop-up with Furry peeking over the top', place: 'lg:w-[calc(272*var(--u))]' },
  { image: 'popup-2', alt: 'Level 21 pop-up: collect 25 stars and 10 flowers, with a Play button', place: 'lg:mt-[calc(65*var(--u))] lg:w-[calc(255*var(--u))]' },
  { image: 'popup-3', alt: 'Level 43 pop-up: out of lives, 5 more lives for 60 coins', place: 'lg:mt-[calc(65*var(--u))] lg:w-[calc(255*var(--u))]' },
  { image: 'popup-4', alt: 'Column strike pop-up: 3 boosters for 150 coins', place: 'max-lg:w-[72%] max-lg:mx-auto lg:mt-[calc(69*var(--u))] lg:w-[calc(174*var(--u))]' },
] as const;

const BUBBLES = ['bubble-1', 'bubble-2', 'bubble-3', 'bubble-4', 'bubble-5', 'bubble-6', 'bubble-7', 'bubble-8', 'bubble-9'] as const;

const GAME_SCREENS = [
  { image: 'game-1', alt: 'Game screen: a ring of colored bubbles around the shooter, 20 moves left' },
  { image: 'game-2', alt: 'Game screen: flower bubbles flying to the goal, 19 moves left' },
  { image: 'game-3', alt: 'Game screen: bubbles in the shape of two wings, 17 moves left' },
] as const;

const CANDY_SCREENS = [
  { image: 'candy-1', alt: 'Sign in screen' },
  { image: 'candy-2', alt: 'Home screen with candy packs' },
  { image: 'candy-3', alt: 'Quick shop screen with a grid of candies' },
  { image: 'candy-4', alt: 'Chocolate Bites product screen' },
  { image: 'candy-5', alt: 'Sprinkles product screen' },
  { image: 'candy-6', alt: 'Cart screen with four items' },
  { image: 'candy-7', alt: 'Order placed screen' },
] as const;

// A row that slides sideways on phones
const slider = 'slide-row slide-row-light max-sm:flex max-sm:snap-x max-sm:scroll-px-[20px] max-sm:px-[20px] sm:overflow-visible sm:pb-0';

function Legit() {
  return (
    <section className="bg-[#121820] text-white overflow-hidden">
      <h2 className="sr-only">Legit Security</h2>
      <div className="relative">
        <Picture name="legit-hero" alt="Legit Security logo" eager small />
        <div className={`px-[20px] pb-[32px] lg:absolute lg:left-[calc(41*var(--u))] lg:bottom-[calc(28*var(--u))] lg:p-0 ${body}`}>
          <p className="font-semibold">My Role:</p>
          <p>UX/UI Freelance 2024</p>
          <p>B2B Cyber security platform</p>
          <Tools name="tools-legit" tools="Figma, ChatGPT, Claude" />
        </div>
      </div>
      <Picture
        name="legit-dashboards"
        alt="Dashboards page: a grid of dashboard cards with search, sorting and a New dashboard button"
        className="ml-auto w-[calc(100%-20px)] sm:w-[82.6%]"
      />
      <Picture
        name="legit-onboarding"
        alt="Custom framework introduction, explaining criteria, requirements and checks"
        className="mt-[20px] w-[calc(100%-20px)] sm:ml-[2.3%] sm:w-[82.9%]"
      />
      <Picture
        name="legit-form"
        alt="Form for building a compliance framework from criteria, requirements and checks"
        className="mt-[20px] lg:mt-[calc(26*var(--u))] mb-[40px] lg:mb-[calc(90*var(--u))] ml-auto w-[calc(100%-20px)] sm:w-[88.6%]"
      />
    </section>
  );
}

function MonstersIslandPop() {
  return (
    <section className="bg-[#2ba8cf] text-white">
      <Picture name="game-cover" alt="Monsters Island Pop cover: three cheering monsters above the game logo, on a tropical beach" small />

      <div className="relative overflow-hidden bg-[linear-gradient(#049cc8,#049cc8_200px,#3097c1_400px,#3097c1_90%,#2ba8cf)] pb-[40px] lg:pb-[calc(20*var(--u))]">
        <Picture name="game-sea" className="absolute top-0 right-0 w-[200%] sm:w-full" />

        <div className={`relative px-[20px] pt-[32px] lg:pl-[calc(50*var(--u))] lg:pt-[calc(44*var(--u))] ${body}`}>
          <div className="flex flex-wrap items-center gap-x-[20px] gap-y-[4px]">
            <p className="text-[24px] leading-[1.5] font-semibold">The Project</p>
            <svg aria-hidden="true" width="24" height="14" viewBox="0 0 24 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="max-sm:hidden">
              <path d="M1 7h21M16.5 1.5 22 7l-5.5 5.5" />
            </svg>
            <div className="flex flex-wrap items-baseline gap-x-[12px] text-[#fff176]">
              <h2 className="text-[20px] leading-[1.5] font-semibold">Monsters Island Pop</h2>
              <p className="flex items-baseline gap-x-[14px] font-medium">
                <span className="text-[16px]">Download</span>
                <a href={APP_STORE} target="_blank" rel="noopener noreferrer" className="text-[18px] underline underline-offset-2 hover:text-white">iOS</a>
                <a href={GOOGLE_PLAY} target="_blank" rel="noopener noreferrer" className="text-[18px] underline underline-offset-2 hover:text-white">Android</a>
              </p>
            </div>
          </div>
          <p className="mt-[16px]">B2C mobile (iOS &amp; Android) casual game.</p>
          <p className="mt-[4px] font-semibold">My Role:</p>
          <p>Basically everything except coding.</p>
          <p className="mt-[4px]">2022 - 2023 “Monsters Island Pop”</p>
          <p className="max-w-[580px]">It’s a fun mix between bubble shooter and match 3 game with unique and new game mechanics.</p>
          <p>Definitely my most ambitious project so far :)</p>
          <Tools name="tools-game" tools="Illustrator, Photoshop, Unity, Midjourney, Animate, Figma" />
        </div>

        <div className="relative mt-[56px] lg:mt-[calc(90*var(--u))]">
          <div aria-hidden="true" className="absolute inset-x-[-10%] top-[-10%] bottom-[-10%] bg-[radial-gradient(closest-side,#00addecc,#00adde00)]" />
          <div className="relative px-[20px] lg:px-[calc(48*var(--u))]">
            <GameHeading>The Monsters</GameHeading>
            <ul className="mt-[16px] lg:mt-0 grid grid-cols-3 gap-[8px] lg:gap-[calc(64*var(--u))] text-center">
              {MONSTERS.map(monster => (
                <li key={monster.name} className="flex flex-col">
                  <div className="relative flex flex-1 items-end justify-center">
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[32%] bg-[radial-gradient(closest-side,#004789,#00478900)]" />
                    <Picture name={monster.image} alt={monster.alt} className={`relative ${monster.width}`} />
                  </div>
                  <h4 className="mt-[8px] text-[14px] sm:text-[18px] leading-[1.5] font-semibold">
                    {monster.name}
                    <br />
                    {monster.kind}
                  </h4>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative mt-[56px] lg:mt-[calc(76*var(--u))] px-[20px] lg:px-[calc(48*var(--u))]">
          <GameHeading>UI Elements</GameHeading>
          <ul className="mt-[16px] lg:mt-0 grid grid-cols-2 sm:grid-cols-4 items-center gap-[20px] lg:flex lg:items-start lg:justify-between lg:gap-0 lg:pr-[calc(20*var(--u))]">
            {POPUPS.map(popup => (
              <li key={popup.image} className={popup.place}>
                <Picture name={popup.image} alt={popup.alt} />
              </li>
            ))}
          </ul>
          <ul aria-label="Game bubbles" className="mt-[24px] lg:mt-[calc(16*var(--u))] flex flex-wrap justify-center lg:flex-nowrap lg:justify-between">
            {BUBBLES.map(bubble => (
              <li key={bubble} className="flex w-[20%] justify-center lg:w-auto">
                <Picture name={bubble} className="h-[78px] w-auto lg:h-[calc(116*var(--u))]" />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative -mt-px overflow-hidden bg-[url(/selected/parts/game-background.webp)] bg-[length:100%_100%] pt-[32px] pb-[72px] lg:pt-[calc(44*var(--u))] lg:pb-[calc(128*var(--u))]">
        <div className="px-[20px] lg:px-[calc(48*var(--u))]">
          <GameHeading>Game Screenshots</GameHeading>
        </div>
        <ul className={`mt-[20px] lg:mt-[calc(34*var(--u))] gap-[16px] sm:grid sm:grid-cols-3 sm:px-[20px] lg:gap-[calc(45*var(--u))] lg:px-[calc(46*var(--u))] ${slider}`}>
          {GAME_SCREENS.map(screen => (
            <li key={screen.image} className="shrink-0 snap-start max-sm:w-[230px]">
              <Picture name={screen.image} alt={screen.alt} />
            </li>
          ))}
        </ul>
        <Picture name="leaves-left" className="pointer-events-none absolute left-0 bottom-0 w-[19.3%]" />
        <Picture name="leaves-right" className="pointer-events-none absolute right-0 bottom-0 w-[13%]" />
      </div>
    </section>
  );
}

function LollipopApp() {
  return (
    <section className="relative bg-[#ffbfc3] py-[40px] xl:pt-[calc(266*var(--u))] xl:pb-[calc(50*var(--u))] overflow-hidden">
      <div className="px-[20px] sm:flex sm:items-center sm:gap-[40px] xl:static xl:block xl:p-0">
        <Picture
          name="candy-logo"
          alt="lollipop logo: a pink lollipop on a blue plate"
          className="w-[260px] sm:w-[320px] xl:absolute xl:left-[calc(40*var(--u))] xl:top-[calc(125*var(--u))] xl:w-[calc(392*var(--u))]"
        />
        <div className={`mt-[16px] sm:mt-0 xl:absolute xl:left-[calc(193*var(--u))] xl:top-[calc(490*var(--u))] ${body} text-[#7a1f3a]`}>
          <h2 className="text-[25px] leading-[1.5] font-semibold">lollipop <span className="text-[20px] font-medium">app</span></h2>
          <p className="mt-[4px] font-semibold">My Role:</p>
          <p>UX/UI</p>
          <p>2021 - Ongoing side project <br />of online handmade candy <br />store for the U.S. market</p>
          <Tools name="tools-candy" tools="Figma, Adobe XD, Illustrator" />
        </div>
      </div>
      <ul className={`mt-[32px] xl:mt-0 gap-[8px] sm:flex sm:flex-wrap sm:justify-center sm:px-[20px] xl:grid xl:grid-cols-4 xl:gap-x-[calc(10.5*var(--u))] xl:gap-y-[calc(11*var(--u))] xl:px-0 xl:ml-[calc(183*var(--u))] xl:w-[calc(967.5*var(--u))] ${slider}`}>
        {CANDY_SCREENS.map((screen, i) => (
          <li key={screen.image} className={`shrink-0 snap-start w-[200px] sm:w-[23%] xl:w-auto ${i === 0 ? 'xl:col-start-2' : ''}`}>
            <Picture name={screen.image} alt={screen.alt} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Fring() {
  return (
    <section className="relative bg-white text-[#458dbd] overflow-hidden">
      <div className={`relative z-10 px-[20px] pt-[40px] -mb-[9%] xl:absolute xl:left-[calc(227*var(--u))] xl:top-[calc(48*var(--u))] xl:m-0 xl:p-0 ${body}`}>
        <h2 className="text-[24px] leading-[1.5] font-semibold">Fring Genband</h2>
        <p className="mt-[8px] font-semibold">My Role:</p>
        <p>UX/UI 2014-2017</p>
        <p>B2B B2C Communication app. Desktop and mobile</p>
        <Tools name="tools-fring" tools="Sketch, Illustrator" />
      </div>
      <Picture name="fring-1" alt="fring on a laptop and a phone: the registration screen over a photo of a boat on a beach" />
      <Picture name="fring-2" alt="Five fring phone screens: welcome, chat, contacts, joining the community and the activation code" />
    </section>
  );
}

export default function SelectedWorkCase() {
  return (
    <div className="w-full max-w-[1440px] lg:px-[120px]">
      <div className="[container-type:inline-size]">
        <article className={`${poppins.className} [--u:calc(100cqw/1215)]`}>
          <h1 className="sr-only">Selected work</h1>
          <Legit />
          <MonstersIslandPop />
          <LollipopApp />
          <Fring />
        </article>
      </div>
    </div>
  );
}
