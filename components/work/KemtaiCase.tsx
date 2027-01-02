import type { ReactNode } from 'react';
import { poppins } from './poppins';

// The Kemtai case study as real text and separate pictures, built from the Figma frames
// kemtai-section-1, 2 and 3. They are 1440px wide; on large screens one Figma pixel is
// var(--u), so the composition scales with the window. On phones everything is one column.
const PARTS = '/kemtai/parts';

function Part({ name, width, height, alt = '', eager = false, className = '' }: {
  name: string;
  width: number;
  height: number;
  alt?: string;
  eager?: boolean;
  className?: string;
}) {
  return (
    <img
      loading={eager ? 'eager' : 'lazy'}
      src={`${PARTS}/${name}`}
      width={width}
      height={height}
      alt={alt}
      className={`max-w-none h-auto ${className}`}
    />
  );
}

function Chapter({ number, title, children, className = '' }: { number: string; title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`relative px-[24px] lg:px-0 ${className}`}>
      <p className="text-[18px] leading-[24px] font-semibold text-[#19b09b]">{number}</p>
      <h2 className="mt-[4px] lg:mt-[8px] text-[26px] leading-[32px] lg:text-[clamp(24px,calc(30*var(--u)),30px)] lg:leading-[24px] font-bold text-[#0f172b]">{title}</h2>
      <p className="mt-[16px] lg:mt-[24px] text-[16px] lg:text-[clamp(14px,calc(16*var(--u)),16px)] leading-[1.5] text-[#64748b]">{children}</p>
    </div>
  );
}

const SETUP_STEPS = [
  { name: 'camera.webp', alt: 'Phone screen: “Allow us to use your camera”, with a privacy note and an “I’m ready, continue” button' },
  { name: 'sound.webp', alt: 'Phone screen: “Adjust your speaker volume to a comfortable level”, with a “Play audio” button' },
  { name: 'position.webp', alt: 'Phone screen: “Position your device”, with a drawing of a person standing in the camera’s view' },
];

const FONTS = [
  { name: 'Semi-bold', weight: 'font-semibold' },
  { name: 'Medium', weight: 'font-medium' },
  { name: 'Regular', weight: 'font-normal' },
];

export default function KemtaiCase() {
  return (
    <div className="w-full max-w-[1440px] [container-type:inline-size]">
      <article className={`${poppins.className} [--u:calc(100cqw/1440)] relative overflow-hidden bg-[#ecf1f4]`}>

        {/* Opening */}
        <header className="relative px-[16px] pt-[16px] lg:px-[calc(70*var(--u))] lg:pt-[calc(81*var(--u))]">
          <div className="relative overflow-hidden rounded-[18px] bg-[#19b09b] text-white lg:h-[calc(720*var(--u))]">
            <Part
              name="curve.svg"
              width={1337}
              height={632}
              eager
              className="absolute w-[900px] left-[-20px] top-[96px] lg:left-[calc(-4.9*var(--u))] lg:top-[calc(-8*var(--u))] lg:w-[calc(1336.55*var(--u))]"
            />
            <div className="relative flex flex-col gap-[40px] px-[24px] pt-[40px] pb-[220px] lg:h-full lg:justify-between lg:gap-0 lg:px-[calc(65*var(--u))] lg:pt-[calc(235*var(--u))] lg:pb-[calc(48*var(--u))]">
              <div>
                <h1 className="text-[36px] lg:text-[clamp(32px,calc(40*var(--u)),40px)] leading-[1] lg:leading-[24px] font-bold">Kemtai</h1>
                <p className="mt-[14px] lg:mt-[19px] text-[18px] lg:text-[clamp(16px,calc(20*var(--u)),20px)] leading-[1.5] lg:leading-[1.7] font-medium">
                  B2B, Ai-powered web app <br className="hidden lg:block" />for physical therapy and wellness.
                </p>
              </div>
              <div className="text-[16px] lg:text-[clamp(13px,calc(16*var(--u)),16px)] leading-[1.5] lg:w-[calc(459*var(--u))]">
                <p className="font-semibold opacity-85">My Role:</p>
                <p className="mt-[4px] opacity-85">Product design &amp; product management for both the patient care management platform and patient.</p>
                <div className="mt-[10px] flex items-center gap-[10px]">
                  <p className="font-semibold">Tools:</p>
                  <div className="flex gap-[4px]">
                    <svg width="22" height="22" viewBox="0 0 22 22" role="img" aria-label="Figma">
                      <rect width="22" height="22" rx="4" />
                      <path fill="#df5b32" d="M11.32 3.78H8.86a2.53 2.53 0 0 0 0 5.06h2.46z" />
                      <path fill="#ec7a69" d="M11.32 3.78h2.44a2.53 2.53 0 0 1 0 5.06h-2.44z" />
                      <path fill="#975ef6" d="M11.32 8.8H8.86a2.53 2.53 0 0 0 0 5.06h2.46z" />
                      <circle fill="#57b9f8" cx="13.78" cy="11.33" r="2.5" />
                      <path fill="#5ecc89" d="M11.32 13.76H8.86a2.53 2.53 0 1 0 2.46 2.53z" />
                    </svg>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Part key={n} name={`tool-${n}.webp`} width={22} height={22} eager className="size-[22px] rounded-[4px]" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* The phone version leaves out the device that is cut by the top of the green card */}
          <picture>
            <source media="(min-width: 1024px)" srcSet={`${PARTS}/hero-phones.webp`} width={848} height={999} />
            <img
              src={`${PARTS}/hero-phones-small.webp`}
              width={1060}
              height={1211}
              alt="Kemtai phone screens: a safety note, an exercise with a timer, the workout list, and the welcome tour"
              className="relative mt-[-216px] ml-[2%] w-[104%] max-w-none h-auto lg:absolute lg:m-0 lg:left-[calc(591*var(--u))] lg:top-[calc(81*var(--u))] lg:w-[calc(848*var(--u))]"
            />
          </picture>
        </header>

        {/* 01 */}
        <section className="relative pt-[24px] pb-[48px] lg:pb-0 lg:pt-[calc(223*var(--u))] lg:min-h-[calc(689*var(--u))]">
          <Chapter number="01" title="About the project" className="lg:ml-[calc(818*var(--u))] lg:w-[calc(488*var(--u))]">
            Kemtai is a computer vision software company, specializing in Ai-powered physical therapy exercise programs. The technology uses webcam to track movement and provide real-time feedback during workouts. This feedback helps the user perform exercises correctly, making it ideal for physical therapy or general fitness routines. The software is designed to be accessible, working on any device with a camera, and eliminates the need for expensive wearables.
          </Chapter>
          <Part name="picture-and-plant.svg" width={233} height={446} className="hidden xl:block absolute left-[calc(1135*var(--u))] top-[calc(163.8*var(--u))] w-[calc(232.75*var(--u))]" />
          <div className="relative mx-auto mt-[32px] h-[500px] w-[320px] lg:static lg:m-0 lg:h-auto lg:w-auto">
            <Part name="window.svg" width={196} height={175} className="absolute left-[150px] top-0 lg:left-[calc(403*var(--u))] lg:top-[calc(128.3*var(--u))] lg:w-[calc(195.6*var(--u))]" />
            <Part name="tall-plant.svg" width={107} height={302} className="absolute left-[213px] top-[125px] lg:left-[calc(412*var(--u))] lg:top-[calc(294*var(--u))] lg:w-[calc(107*var(--u))]" />
            <Part
              name="sign-in.webp"
              width={261}
              height={498}
              alt="Phone screen: signing in to Kemtai with an email, a phone number or Google"
              className="absolute left-0 top-0 lg:left-[calc(198*var(--u))] lg:top-[calc(169*var(--u))] lg:w-[calc(261*var(--u))]"
            />
          </div>
        </section>

        {/* 02 */}
        <section className="relative pt-[48px] pb-[40px] lg:pt-[calc(179*var(--u))] lg:pb-[calc(86*var(--u))]">
          <div className="absolute inset-x-[8px] top-0 h-[560px] overflow-hidden rounded-[18px] bg-[#e2e8f0] lg:inset-x-[calc(70*var(--u))] lg:top-[calc(109*var(--u))] lg:h-[calc(602*var(--u))]">
            <Part name="pictures.svg" width={211} height={161} className="hidden lg:block absolute left-[calc(892*var(--u))] top-[calc(77*var(--u))] w-[calc(210.5*var(--u))]" />
            <Part name="ball.svg" width={331} height={195} className="hidden lg:block absolute right-0 top-[calc(355*var(--u))] w-[calc(331*var(--u))]" />
          </div>
          <Chapter number="02" title="The workout" className="lg:ml-[calc(169*var(--u))] lg:w-[calc(488*var(--u))]">
            A frictionless check-in. Users access their session via a simple web link—no app download required—ensuring they are safe and ready to move in seconds.
          </Chapter>
          {/* On a phone the three steps slide sideways */}
          <div className="relative mt-[16px] flex slide-row snap-x scroll-px-[8px] px-[8px] lg:pb-0 lg:mt-[calc(36*var(--u))] lg:ml-[calc(157*var(--u))] lg:overflow-visible lg:px-0">
            {SETUP_STEPS.map((step) => (
              <Part
                key={step.name}
                name={step.name}
                width={257}
                height={495}
                alt={step.alt}
                className="shrink-0 snap-start w-[257px] mr-[-8px] last:mr-0 lg:w-[calc(257.3*var(--u))] lg:mr-[calc(-3*var(--u))]"
              />
            ))}
          </div>
          <div className="relative flex flex-col items-center px-[8px] lg:mt-[calc(-10*var(--u))] lg:ml-[calc(157*var(--u))] lg:flex-row lg:items-start lg:px-0">
            <Part
              name="workout-phone.webp"
              width={257}
              height={495}
              alt="Phone screen during a workout: the trainer on top, the user below, with an 87% score and 9 of 12 repetitions"
              className="w-[257px] lg:w-[calc(257.3*var(--u))]"
            />
            <Part
              name="workout-wide.webp"
              width={908}
              height={552}
              alt="The same workout on a large screen: the user with tracked body points next to the trainer"
              className="w-full lg:w-[calc(908*var(--u))] lg:ml-[calc(-9*var(--u))]"
            />
          </div>
        </section>

        {/* 03 */}
        <section className="relative pt-[24px] lg:pt-[calc(26*var(--u))]">
          <Part name="exercise.svg" width={405} height={451} className="hidden lg:block absolute left-[calc(1035*var(--u))] top-0 w-[calc(405*var(--u))]" />
          <div className="relative">
            <Part name="incense.svg" width={34} height={115} className="hidden lg:block absolute left-[calc(255*var(--u))] top-[calc(34*var(--u))] w-[calc(33.5*var(--u))]" />
            <Chapter number="03" title="Design Language" className="lg:ml-[calc(319*var(--u))] lg:w-[calc(488*var(--u))]">
              Simple, accessible and encouraging. We moved away from sterile medical aesthetics, using soft pastels and inclusive illustrations to make therapy feel friendly and achievable.
            </Chapter>
          </div>
          <div className="relative mx-[16px] mt-[24px] rounded-[18px] bg-[#e2e8f0] p-[20px] lg:m-0 lg:mt-[22px] lg:ml-[calc(249*var(--u))] lg:w-[clamp(540px,calc(641*var(--u)),641px)] lg:px-[clamp(20px,calc((641*var(--u)-500px)/2),70px)] lg:pt-[42px] lg:pb-[44px]">
            <h3 className="text-[18px] leading-[28px] font-medium text-[#0f172a]" style={{ fontFamily: 'var(--font-heading)' }}>Colors</h3>
            <div className="mt-[8px] flex gap-[16px] lg:gap-[24px] text-[14px] leading-[1.5] font-medium text-[#64748b]">
              <div className="flex-[290]">
                <p>Primary</p>
                <div className="mt-[4px] h-[56px] bg-[#19b09b]" />
              </div>
              <div className="flex-[187]">
                <p>Accents</p>
                <div className="mt-[4px] flex gap-[8px] *:h-[56px] *:flex-1">
                  <div className="bg-[#0f172b]" />
                  <div className="bg-[#fd9a00]" />
                  <div className="bg-white" />
                </div>
              </div>
            </div>
            <h3 className="mt-[21px] text-[18px] leading-[28px] text-[#0f172a]" style={{ fontFamily: 'var(--font-heading)' }}>Fonts</h3>
            <div className="mt-[12px] lg:mt-[16px] grid gap-[10px] lg:grid-cols-3 lg:gap-[16px]">
              {FONTS.map((font) => (
                <div key={font.name} className={`flex items-center gap-[8px] bg-[#f5fafe] p-[10px] ${font.weight}`}>
                  <span className="grid size-[54px] shrink-0 place-items-center bg-white text-[24px] text-[#212121]">Aa</span>
                  <span className="flex flex-col whitespace-nowrap text-[16px] leading-[24px] text-[#212121]">
                    Poppins
                    <span className="text-[12px] leading-[16px] text-[#8491a0] lg:text-[#adb7c1]">{font.name}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
          <Part name="exercise.svg" width={405} height={451} className="ml-auto mt-[32px] w-[300px] lg:hidden" />
        </section>

        {/* 04 */}
        <section className="relative pt-[48px] pb-[40px] lg:pt-[calc(78*var(--u))] lg:pb-[calc(67*var(--u))]">
          <Chapter number="04" title="Care Management" className="lg:ml-[calc(255*var(--u))] lg:w-[calc(488*var(--u))]">
            The clinic&apos;s side of the experience. Therapists see all their patients in one list, with each person&apos;s last activity and how well they&apos;re keeping up with their plan. When something needs to change, they can edit the exercises, sets, repetitions and rest times in one place.
          </Chapter>
          {/* On a phone the wide screens slide sideways, so they stay readable */}
          <div className="relative z-10 mt-[12px] slide-row lg:mt-[calc(21*var(--u))] lg:overflow-visible lg:pb-0">
            <Part
              name="patients.webp"
              width={908}
              height={475}
              alt="The clinic’s patient list: caregiver, last activity, compliance and adherence status for each patient"
              className="w-[720px] lg:w-[calc(908*var(--u))] lg:ml-[calc(158*var(--u))]"
            />
            <Part
              name="edit-plan.webp"
              width={908}
              height={475}
              alt="Editing a patient’s plan: a list of exercises with sets, repetitions, and preparation and rest times"
              className="w-[720px] lg:mt-[calc(-2*var(--u))] lg:w-[calc(908*var(--u))] lg:ml-[calc(510*var(--u))]"
            />
          </div>
          <div className="relative mt-[24px] lg:mt-[calc(-210*var(--u))]">
            <div className="ml-[16px] rounded-l-[18px] bg-[#19b09b] px-[24px] py-[40px] lg:ml-[calc(449*var(--u))] lg:h-[calc(527*var(--u))] lg:px-[calc(81*var(--u))] lg:pt-[calc(257*var(--u))] lg:pb-0">
              <p className="text-[16px] leading-[1.75] lg:text-[clamp(14px,calc(16*var(--u)),16px)] lg:leading-[2] font-medium text-white lg:w-[calc(660*var(--u))]">
                Today, Kemtai supports hundreds of physical therapists and thousands of active patients weekly across the US. By turning any webcam into a motion tracker, we successfully bridged the gap between clinical precision and home accessibility.
              </p>
            </div>
            <Part name="shelf.svg" width={247} height={262} className="mx-auto mt-[32px] lg:m-0 lg:absolute lg:left-[calc(148*var(--u))] lg:top-[calc(44*var(--u))] lg:w-[calc(247*var(--u))]" />
          </div>
        </section>

      </article>
    </div>
  );
}
