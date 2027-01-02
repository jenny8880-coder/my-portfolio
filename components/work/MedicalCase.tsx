import type { CSSProperties, ReactNode } from 'react';

// The Philips (KODEX) case study as real text and separate pictures, built from the Figma
// frame "medical case study". One column on phones; the Figma layout on large screens.
// The pictures are shared by all screen sizes (public/medical/phone and public/medical/parts).

const VIDEO = 'https://www.youtube.com/watch?v=uY3mfcYF6DI';

// Pixel size of each visual, so the browser can reserve its space
const SIZES = {
  'hero-top': [1020, 291],
  'hero-bottom': [1020, 367],
  'tools': [231, 51],
  'monitor': [932, 673],
  'step-1': [219, 219],
  'step-2': [219, 219],
  'step-3': [219, 219],
  'persona': [524, 525],
  'icon-age': [65, 65],
  'icon-gender': [65, 65],
  'icon-location': [65, 65],
  'icon-status': [65, 65],
  'icon-occupation': [65, 65],
  'wireframes': [993, 938],
  'first-1': [600, 233],
  'first-2': [595, 238],
  'first-3': [605, 233],
  'first-4': [595, 233],
  'ring': [287, 287],
  'orientation': [282, 282],
  'accuracy': [99, 39],
  'select-pv': [165, 224],
  'restart': [37, 37],
  'alert': [39, 37],
  'steps': [326, 34],
  'wizard-1': [384, 734],
  'wizard-2': [384, 734],
  'wizard-3': [384, 734],
  'wizard-4': [384, 734],
  'wizard-5': [384, 734],
  'flow-1': [1601, 884],
  'flow-2': [1601, 884],
  'flow-3': [1729, 974],
  'flow-4': [1549, 870],
  'flow-5': [1646, 932],
  'photo-1': [559, 320],
  'photo-2': [559, 320],
  'photo-3': [559, 319],
  'photo-4': [559, 319],
} as const;

function Visual({ name, alt = '', className = 'w-full' }: { name: keyof typeof SIZES; alt?: string; className?: string }) {
  const [width, height] = SIZES[name];
  return (
    <img
      src={`/medical/phone/${name}.webp`}
      width={width}
      height={height}
      alt={alt}
      loading="lazy"
      className={`h-auto ${className}`}
    />
  );
}

const heading: CSSProperties = { fontFamily: 'var(--font-heading)' };

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-[16px]">
      <h2 className="border-l-4 border-[#0ea5e9] pl-[12px] text-[#0ea5e9] text-[24px] leading-[30px] font-medium tracking-[-0.4px]" style={heading}>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Subheading({ children }: { children: ReactNode }) {
  return <h3 className="text-[#0f172a] text-[18px] leading-[28px] tracking-[0.1px]" style={heading}>{children}</h3>;
}

// Full-width grey (or dark) panel
function Panel({ dark, children, className = '' }: { dark?: boolean; children: ReactNode; className?: string }) {
  return (
    <div className={`-mx-[20px] sm:mx-0 px-[20px] lg:px-[24px] py-[24px] ${dark ? 'bg-[#2c3f53] text-white' : 'bg-[#f0f0f0]'} ${className}`}>
      {children}
    </div>
  );
}

// A subheading with its text or list
function Block({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col gap-[12px] ${className}`}>
      <Subheading>{title}</Subheading>
      {children}
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc pl-[24px]">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  );
}

function PlainList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-[6px] lg:gap-[12px]">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  );
}

const PERSONA_FACTS = [
  { icon: 'icon-age', text: 'Age: 49 Years' },
  { icon: 'icon-gender', text: 'Gender: Male' },
  { icon: 'icon-location', text: 'Location: Washington, USA' },
  { icon: 'icon-status', text: 'Marital Status: Married' },
  { icon: 'icon-occupation', text: 'Occupation: Cardiac Electrophysiologist (EP)' },
] as const;

const CRYO_STEPS = [
  { image: 'step-1', text: 'Cryoballoon is attached to the catheter and guided to the pulmonary vein.' },
  { image: 'step-2', text: 'The cryoballoon is inflated.' },
  { image: 'step-3', text: 'The balloon is chilled to -30 degrees Celsius, freezing and destroying the tissue in the pulmonary vein.' },
] as const;

const WIZARD_STATES = [
  { image: 'wizard-1', label: 'Inactive' },
  { image: 'wizard-2', label: 'Baseline' },
  { image: 'wizard-3', label: 'Partial Occlusion' },
  { image: 'wizard-4', label: 'Full Occlusion' },
  { image: 'wizard-5', label: 'Freezing Process' },
] as const;

// Each screen with its share of the row width on large screens, then the note that leads to the next one
const WORKFLOW = [
  { image: 'flow-1', width: '61%', alt: 'Start screen: choose Cryo or RF', next: 'CS defines the catheters that will be used during the procedure' },
  { image: 'flow-2', width: '61%', alt: 'Catheter setup screen', next: 'The system is set. The imaging is about to begin' },
  { image: 'flow-3', width: '65.8%', alt: 'Imaging screen before the 3D image appears', next: 'Once the imaging process has begun and the catheter has reached the heart, a 3D image will be displayed on the screen' },
  { image: 'flow-4', width: '59%', alt: 'Imaging screen with the 3D image of the heart', next: 'After ablation is completed, the physician reviews and finishes the procedure' },
  { image: 'flow-5', width: '62.7%', alt: 'Review screen with the occluded vein and results', next: null },
] as const;

/* ---------- Pieces ---------- */

// The balloon with its labels and arrows; 268 x 223 in the design
function Balloon() {
  return (
    <div className="relative w-[268px] h-[223px] shrink-0 text-[16px] leading-[24px] text-[#466475]">
      <img src="/medical/parts/balloon.webp" width={344} height={447} alt="Cryoballoon on its catheter, with the electrodes at the tip" loading="lazy" className="w-[172px] h-auto" />
      <svg width="268" height="223" viewBox="0 0 268 223" fill="none" stroke="#466475" className="absolute inset-0" aria-hidden="true">
        <path d="M174 19L150 24M155 20L150 24L156 26M186 81L160 51M161 57L160 51L166 52M132 139L109 119M110 125L109 119L115 120" />
      </svg>
      <span className="absolute left-[176px] top-[8px]">Catheter</span>
      <span className="absolute left-[187px] top-[68px]">Electrodes</span>
      <span className="absolute left-[134px] top-[127px]">Cryoballoon</span>
      <a
        href={VIDEO}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute left-[119px] top-[190px] py-[4px] text-[18px] leading-[28px] text-[#0284c7] underline-offset-4 hover:underline"
        style={heading}
      >
        Watch video<span className="sr-only"> about cryo ablation (opens YouTube in a new tab)</span>
      </a>
    </div>
  );
}

// The line that leads from a note down to the next screen
function Elbow({ mirrored }: { mirrored: boolean }) {
  return (
    <span aria-hidden="true" className={`absolute top-[43%] bottom-[2px] w-[40px] ${mirrored ? 'left-0 -scale-x-100' : 'right-0'}`}>
      <span className="absolute inset-0 right-[4px] border-t border-r border-[#9ca8bd] rounded-tr-[8px]" />
      <svg width="9" height="6" viewBox="0 0 9 6" fill="none" stroke="#9ca8bd" className="absolute right-0 bottom-0"><path d="M.5 1l4 4l4-4" /></svg>
    </span>
  );
}

function Workflow() {
  return (
    <ol className="flex flex-col gap-[8px] lg:gap-[28px]">
      {WORKFLOW.map(({ image, width, alt, next }, i) => {
        const mirrored = i % 2 === 1;
        return (
          <li
            key={image}
            className={`flex flex-col items-center gap-[8px] lg:items-stretch lg:gap-[16px] ${mirrored ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}
            style={{ '--w': width } as CSSProperties}
          >
            <Visual name={image} alt={alt} className="w-full lg:w-[var(--w)] lg:shrink-0 lg:self-start" />
            {next && (
              <div className="w-full flex flex-col items-center gap-[8px] lg:relative lg:block lg:flex-1">
                <span aria-hidden="true" className="w-px h-[16px] bg-[#9ca8bd] lg:hidden" />
                <div className={`w-full lg:absolute lg:top-[43%] lg:-translate-y-1/2 lg:flex lg:items-center ${mirrored ? 'lg:flex-row-reverse lg:pl-[40px]' : 'lg:pr-[40px]'}`}>
                  <span aria-hidden="true" className="hidden lg:block h-px w-[24px] xl:w-[45px] shrink-0 bg-[#9ca8bd]" />
                  <p className="bg-white border border-[#9ca8bd] rounded-[8px] px-[16px] py-[10px] font-medium text-[16px] leading-[24px] lg:flex-1">{next}</p>
                </div>
                <span aria-hidden="true" className="w-px h-[16px] bg-[#9ca8bd] lg:hidden" />
                <div className="hidden lg:block"><Elbow mirrored={mirrored} /></div>
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

// A picture with its explanation: side by side on phones, text above the picture on large screens
function Highlight({ image, children }: { image: 'ring' | 'orientation'; children: ReactNode }) {
  return (
    <div className="flex items-center gap-[16px] lg:flex-col-reverse lg:text-center">
      <Visual name={image} className="w-[112px] lg:w-[143px] shrink-0" />
      <p>{children}</p>
    </div>
  );
}

/* ---------- Page ---------- */

export default function MedicalCase() {
  return (
    <article
      className="w-full max-w-[640px] lg:max-w-[1440px] mx-auto px-[20px] lg:px-[120px] lg:pt-[56px] flex flex-col gap-[40px] lg:gap-[32px] text-[#4b5563] text-[16px] leading-[24px]"
      style={{ fontFamily: 'var(--font-inter)' }}
    >
      <h1 className="sr-only">EPD - Philips: KODEX intracardiac navigation system</h1>

      {/* Opening: the text box sits between two strips of the photo on phones, and on the photo on large screens */}
      <header className="-mx-[20px] sm:mx-0 lg:relative lg:h-[420px] xl:h-auto xl:aspect-[1360/549] lg:flex lg:flex-col lg:justify-center">
        <Visual name="hero-top" alt="Physicians looking at the KODEX system during a procedure" className="w-full lg:hidden" />
        <picture className="hidden lg:block">
          <source media="(max-width: 1023px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" />
          <img
            src="/medical/parts/hero.webp"
            width={2400}
            height={969}
            alt="Physicians looking at the KODEX system during a procedure"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </picture>
        <div className="relative bg-[#444964] text-white px-[20px] py-[24px] flex flex-col gap-[12px] lg:gap-0 lg:w-[61.2%] lg:px-[32px] lg:py-[28px] xl:px-[60px] xl:py-[49px] lg:font-medium">
          <p>KODEX is a B2B intracardiac navigation system for imaging, RF and Cryo ablations. It was developed by EPD - Philips company.</p>
          <p>The system provides a way to create a real time 3D image of the heart. It uses dielectric imaging to create images without X-ray or other radiation-based imaging techniques. It is used to guide ablation procedures for the treatment of heart rhythm disorders.</p>
        </div>
        <Visual name="hero-bottom" className="w-full lg:hidden" />
      </header>

      <Section title="My role">
        <div className="flex flex-col gap-[12px] lg:gap-0">
          <p>Design Lead, UX Research &amp; UI design.</p>
          <p>I joined Philips EPD as a solo UX/UI designer, supported by the Philips usability team. The system, designed by an outsourced company, was about to be released to the market, but needed a rapid redesign.</p>
          <p className="font-medium">*Given the complexity of the system and the vast scope of my contributions, I will focus on the design and implementation of the Cryo Occlusion tool.</p>
        </div>
        <div className="flex items-center gap-[12px]">
          <span className="font-semibold text-[#0f172a]">Tools:</span>
          <Visual name="tools" alt="Adobe XD, Illustrator, Photoshop, Animate" className="w-[115px]" />
        </div>
      </Section>

      <Section title="Basic information">
        <div className="flex flex-col gap-[16px] lg:grid lg:grid-cols-[1fr_36%] lg:gap-x-[40px]">
          <Visual name="monitor" alt="KODEX screen showing a 3D image of the heart" className="w-full lg:col-start-2 lg:row-start-1 xl:-mt-[46px]" />
          <div className="flex flex-col gap-[16px] lg:col-start-1 lg:row-start-1">
            <Block title="Who uses the system?">
              <p>CS - clinical specialist, usually sits in another room, close to the monitor and operates the system.</p>
            </Block>
            <Block title="What is Cryo ablation?">
              <div className="flex flex-col gap-[12px] lg:gap-0">
                <p>Instead of burning point by point with the tip of a catheter, it is possible to treat a much larger area with a rapid tissue freezing.</p>
                <p>Electrophysiologist - the one who inserts the catheter and performs ablations. He stands in the operation room in front of a big monitor.</p>
                <p>Efficient communication between the electrophysiologist and the CS is crucial for the success of the procedure. The electrophysiologist maneuvers the catheter, while guiding the CS how to operate the system to achieve the best results.</p>
              </div>
            </Block>
          </div>
          <Block title="What is ablation procedure?" className="lg:col-span-2">
            <div className="flex flex-col gap-[12px] lg:gap-0">
              <p>RF - Radio frequency ablation is a minimally invasive procedure to treat abnormal heart rhythms - arrhythmia.</p>
              <p>Physician inserts a catheter through a vein to the heart. The catheter has electrodes that provide dielectric data to create a real-time image of the heart.</p>
              <p>Once the image is established, the physician performs ablations on the heart tissue. The catheter tip &ldquo;burns&rdquo; the tissue in different areas of the heart to restore normal electrical activity.</p>
            </div>
          </Block>
        </div>
      </Section>

      <Section title="Cryo Ablation Workflow">
        <Panel>
          <p>The procedure is performed by Medtronic CRYOABLATION SYSTEM during a long X-ray exposure.</p>
          <div className="mt-[28px] lg:mt-[34px] lg:mb-[24px] flex flex-col items-center gap-[24px] xl:flex-row xl:items-start xl:gap-[40px]">
            <Balloon />
            <ol className="w-full flex flex-col gap-[16px] lg:flex-row lg:justify-between lg:gap-[28px] xl:pt-[19px] text-[#466475]">
              {CRYO_STEPS.map(step => (
                <li key={step.image} className="flex items-center gap-[16px] lg:flex-1 lg:flex-col-reverse lg:justify-end lg:gap-[16px] lg:text-center">
                  <Visual name={step.image} className="w-[104px] lg:w-[110px] shrink-0 rounded-[5px]" />
                  <p className="lg:min-h-[96px] xl:min-h-[120px] min-[87.5rem]:min-h-[96px]">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Panel>
      </Section>

      <div className="grid gap-[40px] lg:grid-cols-2 lg:gap-[24px]">
        <Section title="The problem">
          <Panel className="flex-1">
            <p>Long exposure to X-ray for the patient and the physician.</p>
            <p className="mt-[12px] lg:mt-0">The physician needs to use X-ray imaging to guide the catheter to the target area in the heart and to monitor the progress of the ablation procedure.</p>
          </Panel>
        </Section>
        <Section title="The solution">
          <Panel className="flex-1">
            <p>The KODEX system solves the problem by using dielectric imaging technology to generate a real-time 3D image of the heart.</p>
            <p className="mt-[12px] lg:mt-0">This image allows the physician to guide the catheter to the target area and monitor the progress of the ablation procedure without having to use X-ray imaging.</p>
          </Panel>
        </Section>
      </div>

      <Section title="User persona">
        <Panel className="flex flex-col gap-[24px] lg:flex-row lg:gap-[32px]">
          <div className="lg:w-[260px] xl:w-[280px] lg:shrink-0">
            <div className="flex flex-col items-center gap-[12px] text-center">
              <Visual name="persona" className="w-[180px] lg:w-[240px] xl:w-[262px]" />
              <Subheading>Dr. Michael Rosenfeld</Subheading>
            </div>
            <ul className="mt-[24px] lg:mt-[32px] flex flex-col gap-[12px] text-[#0f172a] text-[18px] leading-[26px]" style={heading}>
              {PERSONA_FACTS.map(fact => (
                <li key={fact.icon} className="flex items-center gap-[16px]">
                  <Visual name={fact.icon} className="w-[32px] shrink-0" />
                  {fact.text}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1 grid content-start gap-[20px] xl:grid-cols-[1fr_200px] min-[87.5rem]:grid-cols-[1fr_280px] xl:gap-x-[36px] xl:gap-y-[16px]">
            <Block title="About">
              <p>Dr. Michael Rosenfeld is a senior cardiac electrophysiologist specializing in catheter ablation procedures for complex arrhythmias, including atrial fibrillation and ventricular tachycardia. He works primarily in a high-volume academic medical center, performing multiple procedures per day while also mentoring fellows and collaborating with multidisciplinary care teams. Outside of work, Michael values time with his family, enjoys cycling, and follows medical innovation closely.</p>
            </Block>
            <Block title="Personality">
              <PlainList items={['Calm under pressure', 'Highly focused', 'Detail-oriented', 'Decisive']} />
            </Block>
            <Block title="Motivations">
              <BulletList items={[
                'Delivering precise, safe, and efficient ablation procedures.',
                'Reducing procedure time while maintaining clinical accuracy.',
                'Staying at the forefront of electrophysiology technologies and techniques.',
                'Improving patient outcomes through better mapping and visualization tools.',
                'Maintaining focus and control in high-pressure procedural environments.',
              ]} />
            </Block>
            <Block title="Technical Skills">
              <PlainList items={['Highly tech-savvy', 'Advanced EP mapping systems', 'Medical imaging & visualization tools']} />
            </Block>
            <Block title="Goals" className="xl:col-span-2">
              <BulletList items={[
                'Achieve faster and more confident clinical decision-making during ablation procedures.',
                'Reduce physical and mental fatigue during long procedures.',
                'Trust the technology to support—not interrupt—clinical flow.',
              ]} />
            </Block>
            <Block title="Pain Points" className="xl:col-span-2">
              <BulletList items={[
                'High cognitive load when interpreting multiple data sources simultaneously.',
                'Limited visibility or clarity during complex mapping scenarios.',
                'High exposure to X-ray.',
                'Time pressure in high-volume EP labs.',
              ]} />
            </Block>
          </div>
        </Panel>
      </Section>

      <Section title="Cryo occlusion tool design process">
        <div className="flex flex-col gap-[12px] lg:gap-0">
          <p>Philips EPD and Medtronic have partnered to develop a more efficient and safer way (by reducing X-ray exposure) to perform cryo-ablation procedures.</p>
          <p>Cryo Occlusion tool provides real-time assessment of the Cryoballoon placement and vein occlusion before freezing.</p>
        </div>
        <Panel className="flex flex-col gap-[20px] lg:gap-[24px]">
          <Subheading>Wireframes &amp; Tests</Subheading>
          <div className="flex flex-col gap-[20px] lg:grid lg:grid-cols-[38%_1fr] lg:items-start lg:gap-[56px]">
            <Visual name="wireframes" alt="Five wireframes of the occlusion tool" />
            <div className="flex flex-col gap-[20px] lg:gap-[16px]">
              <p>First solid working feature took 1.5 years of research, testing, and development which included:</p>
              <ul className="list-disc pl-[24px] lg:columns-2 xl:columns-3">
                {['15 Observations', 'User Interviews', 'User persona', 'User journey', 'Wireframes and mocks', 'Prototypes', 'Animated demos', 'User testings', 'Usability testings'].map(item => <li key={item}>{item}</li>)}
              </ul>
              <h3 className="text-[#0f172a] text-[18px] leading-[27px] font-medium lg:text-center lg:mt-[20px]" style={{ fontFamily: 'var(--font-body)' }}>First Version</h3>
              <div className="grid gap-[12px] lg:grid-flow-col lg:grid-rows-2 lg:grid-cols-2 lg:gap-x-[28px] lg:gap-y-[20px]">
                <Visual name="first-1" alt="First version, step 1: target vein accessed" />
                <Visual name="first-3" alt="First version, step 2: balloon inflated" />
                <Visual name="first-2" alt="First version, step 6: vein partly occluded" />
                <Visual name="first-4" alt="First version, step 6: vein fully occluded" />
              </div>
            </div>
          </div>
          <div className="font-medium flex flex-col gap-[12px] lg:gap-0">
            <p>The tool is a step-by-step guide (wizard) designed to help and support physicians in completing a successful procedure.</p>
            <p>*Despite development limitations that dictated complexity and number of wizard steps, we managed to reduce it from 8 to 4.</p>
          </div>
        </Panel>
      </Section>

      <Section title="Wizard highlights">
        <Panel dark className="lg:font-medium">
          <div className="grid gap-[20px] lg:grid-cols-2 lg:gap-[32px] xl:flex xl:justify-between xl:items-start xl:gap-[24px]">
            <Highlight image="ring">Shows real-time how well <br className="hidden lg:block" />the balloon occludes the vein</Highlight>
            <Highlight image="orientation">PV orientation: <br className="hidden lg:block" />superior, inferior, posterior, anterior</Highlight>
            <ul className="flex flex-col gap-[14px] lg:gap-[32px] lg:pl-[24px] xl:pl-0">
              <li className="flex items-center gap-[12px] lg:gap-[18px]">Accuracy level <Visual name="accuracy" className="w-[50px]" /></li>
              <li className="flex items-center gap-[12px] lg:items-start">
                <span className="lg:w-[112px]">Select PV menu</span>
                <Visual name="select-pv" alt="RIPV, RSPV, LIPV, LSPV" className="w-[83px]" />
              </li>
            </ul>
            <ul className="flex flex-col gap-[14px] lg:gap-[32px]">
              <li className="flex items-center gap-[12px]">Restart <Visual name="restart" className="w-[19px]" /></li>
              <li className="flex items-center gap-[12px]">Accuracy alert <Visual name="alert" className="w-[20px]" /></li>
              <li className="flex items-center gap-[12px]"><span className="whitespace-nowrap">Step indication</span> <Visual name="steps" className="w-[150px]" /></li>
            </ul>
          </div>
          {/* The five states slide sideways until there is room for all of them */}
          <div
            role="region"
            aria-label="The five wizard states"
            tabIndex={0}
            className="mt-[24px] -mx-[20px] px-[20px] scroll-px-[20px] flex gap-[16px] slide-row slide-row-light snap-x xl:pb-0 lg:-mx-[24px] lg:px-[24px] xl:justify-between xl:gap-[8px]"
          >
            {WIZARD_STATES.map(state => (
              <figure key={state.image} className="w-[226px] lg:w-[192px] xl:w-[184px] min-[87.5rem]:w-[192px] shrink-0 snap-start flex flex-col gap-[8px]">
                <figcaption className="text-center">{state.label}</figcaption>
                <Visual name={state.image} alt={`Wizard: ${state.label}`} />
              </figure>
            ))}
          </div>
          <p className="mt-[16px] text-[#cbd5e1]">*The indication changes realtime with the movement of the catheter</p>
        </Panel>
      </Section>

      <Section title="System workflow overview">
        <Panel><Workflow /></Panel>
      </Section>

      <Section title="Summary">
        <Panel className="flex flex-col gap-[20px] lg:grid lg:grid-cols-[1fr_44%] lg:items-start lg:gap-[40px]">
          <div className="font-medium flex flex-col gap-[12px] lg:gap-0">
            <p>Working on KODEX, especially the Cryo feature, has been one of my most challenging and insightful experiences. I spent a significant amount of time observing physicians operating, conducting interviews, and collaborating with an incredible dev team. The development of the Cryo tool required significant effort, research, and perseverance. It was challenging for physicians to adopt the new tool because it required them to change their familiar workflow.</p>
            <p>However, the results were ultimately very satisfying. We succeeded in creating a highly accurate tool that physicians are now using.</p>
          </div>
          <div className="grid gap-[12px] sm:grid-cols-2 lg:gap-[8px]">
            <Visual name="photo-1" alt="Physician operating next to X-ray and KODEX screens" />
            <Visual name="photo-2" alt="Physician during a procedure in front of the KODEX screens" />
            <Visual name="photo-3" alt="Physicians in the operating room" />
            <Visual name="photo-4" alt="Two team members at the KODEX screens in the control room" />
          </div>
        </Panel>
      </Section>
    </article>
  );
}
