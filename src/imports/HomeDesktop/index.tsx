import svgPaths from "./svg-chuq39wzbe";
import imgPlaceholderImage from "./4904336e9281108505e9303aca8e335395e2373e.png";
import imgPlaceholderImage1 from "./86404d1775ecc02db55c491b084a7290606fa7e0.png";
import imgPlaceholderImage2 from "./801866119e6029fadcbd4b970c185e5628968420.png";
import imgPlaceholderImage3 from "./e92de2fb857078d138d24cced07f43997b60e548.png";
import imgPlaceholderImage4 from "./0f01b728a33602fb3f653d28a0b6eaed65da9a28.png";
import imgPlaceholderImage5 from "./ad06d76e425f505f519ce1b926a7e771e5aec8a1.png";
import imgPlaceholderImage6 from "./7a505096de25472069c0a892675e0a5f5b9e9284.png";
import imgPlaceholderImage7 from "./527ccf1cfa9a8af9ef83d3e2b86ca5923d63032e.png";
import imgTabPane1 from "./d568b164c26b35eebe6a407c03f478bc8049c84b.png";
import imgPlaceholderImage8 from "./40fed9e84beed9c88ca21ebd52b57a72004d621a.png";
import imgPlaceholderImage9 from "./9a689b6728258218283937226da757773b2955a8.png";
import imgPlaceholderImage10 from "./28c996a484abc6a6532fe83e61618e0ed8a2a3b3.png";
import imgAvatarImage from "./7c3f7822b5ef51f414591df739e740a6d4660561.png";
import imgAvatarImage1 from "./6a0574518ecd28c2e13929af8cad79be252d97bd.png";
import imgAvatarImage2 from "./ea6321d769c04b3a0debb0dccc95050b45b9d3de.png";
import imgTabPane2 from "./8f7177fc4556cbd2b5da3f3912a672b6e932dba2.png";
import imgPlaceholderImage11 from "./5ed9dad0635f23bb9e5ef63f0fe920293f2f3dc2.png";
import imgPlaceholderImage12 from "./4659c93f9085bee0326c6669766a86a11e8a886e.png";
import imgPlaceholderImage13 from "./c0935a03015129ce5e7b197b3b40705e38567579.png";
import imgPlaceholderImage14 from "./9e006e4cc3d6ea1a45bb6dc7900924da2bb4f6c7.png";

function Content() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start relative shrink-0 text-[#080509] w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.1] relative shrink-0 text-[84px] tracking-[0.84px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Helping individuals and organizations unlock their full potential
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[20px] w-full">I work with leaders and professionals who are ready to grow. Through coaching, we build clarity, confidence, and the skills that matter most.</p>
    </div>
  );
}

function Actions() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Actions">
      <div className="bg-[#1f6b5b] content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[100px] shrink-0" data-name="Button">
        <div aria-hidden className="absolute border border-[#1f6b5b] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[18px] text-white whitespace-nowrap">Book a session</p>
      </div>
      <div className="content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[100px] shrink-0" data-name="Button">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">View my work</p>
      </div>
    </div>
  );
}

function Column() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-start min-w-px relative" data-name="Column">
      <Content />
      <Actions />
    </div>
  );
}

function Component() {
  return (
    <div className="content-stretch flex gap-[80px] items-center relative shrink-0 w-full" data-name="Component">
      <Column />
      <div className="aspect-[600/600] flex-[1_0_0] min-w-px relative rounded-[16px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgPlaceholderImage} />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start max-w-[1280px] min-w-px relative" data-name="Container">
      <Component />
    </div>
  );
}

function Header() {
  return (
    <div className="bg-[#f2f2f2] relative shrink-0 w-full" data-name="Header / 1 /">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center px-[64px] py-[112px] relative size-full">
          <Container />
        </div>
      </div>
    </div>
  );
}

function LogoWide() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[36px] left-[calc(50%-0.33px)] top-1/2 w-[70px]" data-name="Logo-wide 1">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70 36">
        <g clipPath="url(#clip0_4_1233)" id="Logo-wide 1">
          <path d={svgPaths.p2a3a6680} fill="var(--fill-0, #080509)" id="Vector" />
          <path d={svgPaths.p611b180} fill="var(--fill-0, #080509)" id="Vector_2" />
          <path d={svgPaths.pf19e700} fill="var(--fill-0, #080509)" id="Vector_3" />
          <path d={svgPaths.p3342b000} fill="var(--fill-0, #080509)" id="Vector_4" />
          <path clipRule="evenodd" d={svgPaths.p16e9bf00} fill="var(--fill-0, #080509)" fillRule="evenodd" id="Vector_5" />
        </g>
        <defs>
          <clipPath id="clip0_4_1233">
            <rect fill="white" height="36" width="70" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center relative shrink-0 w-[80px]" data-name="Content">
      <div className="h-[36px] overflow-clip relative shrink-0 w-[84px]" data-name="Company Logo">
        <LogoWide />
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Link">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">About</p>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Link">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Services</p>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Link">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Work</p>
    </div>
  );
}

function ChevronDown() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Chevron Down">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Chevron Down">
          <path clipRule="evenodd" d={svgPaths.pee47f00} fill="var(--fill-0, #080509)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function NavLinkDropdown() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Nav Link Dropdown">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Resources</p>
      <ChevronDown />
    </div>
  );
}

function Link3() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0" data-name="Link">
      <NavLinkDropdown />
    </div>
  );
}

function NavLinks() {
  return (
    <div className="content-stretch flex gap-[32px] items-center justify-end relative shrink-0" data-name="Nav links">
      <Link />
      <Link1 />
      <Link2 />
      <Link3 />
    </div>
  );
}

function Actions1() {
  return (
    <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0" data-name="Actions">
      <div className="content-stretch flex items-center justify-center px-[10px] py-[4px] relative rounded-[100px] shrink-0" data-name="Button">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Contact</p>
      </div>
      <div className="bg-[#1f6b5b] content-stretch flex items-center justify-center px-[10px] py-[4px] relative rounded-[100px] shrink-0" data-name="Button">
        <div aria-hidden className="absolute border border-[#1f6b5b] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[18px] text-white whitespace-nowrap">Book</p>
      </div>
    </div>
  );
}

function Column1() {
  return (
    <div className="content-stretch flex gap-[32px] items-center justify-center relative shrink-0" data-name="Column">
      <NavLinks />
      <Actions1 />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Content1 />
      <Column1 />
    </div>
  );
}

function Navbar() {
  return (
    <div className="bg-[#f2f2f2] h-[72px] relative shrink-0 w-full" data-name="Navbar / 1 /">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[64px] relative size-full">
          <Container1 />
        </div>
      </div>
    </div>
  );
}

function TaglineWrapper() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Tagline Wrapper">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#080509] text-[16px] text-center whitespace-nowrap">Focus</p>
    </div>
  );
}

function Content2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-center relative shrink-0 text-[#080509] text-center w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[60px] tracking-[0.6px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        What I do best
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[20px] w-full">Build stronger leaders and clearer minds</p>
    </div>
  );
}

function SectionTitle() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[768px] relative shrink-0 w-full" data-name="Section Title">
      <TaglineWrapper />
      <Content2 />
    </div>
  );
}

function TaglineWrapper1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Tagline Wrapper">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Leadership</p>
    </div>
  );
}

function Content4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start relative shrink-0 text-[#080509] w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[48px] tracking-[0.48px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Leadership development
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">Navigate complexity with confidence and vision</p>
    </div>
  );
}

function ContentTop() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content Top">
      <TaglineWrapper1 />
      <Content4 />
    </div>
  );
}

function Actions2() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-name="Actions">
      <div className="relative rounded-[100px] shrink-0" data-name="Button">
        <div className="content-stretch flex items-center justify-center overflow-clip px-[12px] py-[6px] relative rounded-[inherit] size-full">
          <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Explore</p>
        </div>
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
      </div>
      <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Arrow</p>
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
          <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
              <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-start justify-center p-[48px] relative size-full">
          <ContentTop />
          <Actions2 />
        </div>
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[16px] self-stretch" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Content3 />
        <div className="h-[360px] relative shrink-0 w-full" data-name="Placeholder Image">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage1} />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[17px]" />
    </div>
  );
}

function Content6() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[#080509] w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[32px] tracking-[0.32px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Personal growth
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">{`Unlock potential you didn't know existed`}</p>
    </div>
  );
}

function ContentTop1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Content Top">
      <div className="relative shrink-0 size-[48px]" data-name="enable">
        <div className="absolute inset-[8.09%_7.91%_7.91%_7.91%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.407 40.321">
            <path d={svgPaths.p22428a00} fill="var(--fill-0, #080509)" id="Vector" />
          </svg>
        </div>
      </div>
      <Content6 />
    </div>
  );
}

function Actions3() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Actions">
      <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Arrow</p>
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
          <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
              <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content5() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <ContentTop1 />
        <Actions3 />
      </div>
    </div>
  );
}

function Card1() {
  return (
    <div className="bg-white flex-[1_0_0] h-full min-w-px relative rounded-[16px]" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Content5 />
      </div>
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[17px]" />
    </div>
  );
}

function Content8() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[#080509] w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[32px] tracking-[0.32px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        People management
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">Create teams that perform and thrive</p>
    </div>
  );
}

function ContentTop2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Content Top">
      <div className="relative shrink-0 size-[48px]" data-name="stress_management">
        <div className="absolute inset-[7.66%_7.96%_7.59%_7.96%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.359 40.6815">
            <path d={svgPaths.pf728a00} fill="var(--fill-0, #080509)" id="Vector" />
          </svg>
        </div>
      </div>
      <Content8 />
    </div>
  );
}

function Actions4() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Actions">
      <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Arrow</p>
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
          <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
              <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content7() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <ContentTop2 />
        <Actions4 />
      </div>
    </div>
  );
}

function Card2() {
  return (
    <div className="bg-white flex-[1_0_0] h-full min-w-px relative rounded-[16px]" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Content7 />
      </div>
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[17px]" />
    </div>
  );
}

function Row1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[32px] items-start min-h-px relative w-[640px]" data-name="Row">
      <Card1 />
      <Card2 />
    </div>
  );
}

function Content10() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[#080509] w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[32px] tracking-[0.32px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Career clarity
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">Find direction that aligns with your values</p>
    </div>
  );
}

function ContentTop3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Content Top">
      <div className="relative shrink-0 size-[48px]" data-name="directions">
        <div className="absolute inset-[7.45%_7.45%_7.47%_7.47%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.838 40.838">
            <path d={svgPaths.p1db07b00} fill="var(--fill-0, #080509)" id="Vector" />
          </svg>
        </div>
      </div>
      <Content10 />
    </div>
  );
}

function Actions5() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Actions">
      <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Arrow</p>
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
          <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
              <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content9() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <ContentTop3 />
        <Actions5 />
      </div>
    </div>
  );
}

function Card3() {
  return (
    <div className="bg-white flex-[1_0_0] h-full min-w-px relative rounded-[16px]" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Content9 />
      </div>
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[17px]" />
    </div>
  );
}

function Content12() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[#080509] w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[32px] tracking-[0.32px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Confidence building
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">Develop the presence leaders need</p>
    </div>
  );
}

function ContentTop4() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Content Top">
      <div className="relative shrink-0 size-[48px]" data-name="build">
        <div className="absolute inset-[11.78%_13.57%_13.33%_11.76%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35.8447 35.9505">
            <path d={svgPaths.p31f7b800} fill="var(--fill-0, #080509)" id="Vector" />
          </svg>
        </div>
      </div>
      <Content12 />
    </div>
  );
}

function Actions6() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Actions">
      <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Arrow</p>
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
          <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
              <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content11() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <ContentTop4 />
        <Actions6 />
      </div>
    </div>
  );
}

function Card4() {
  return (
    <div className="bg-white flex-[1_0_0] h-full min-w-px relative rounded-[16px]" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Content11 />
      </div>
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[17px]" />
    </div>
  );
}

function Row2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[32px] items-start min-h-px relative w-[640px]" data-name="Row">
      <Card3 />
      <Card4 />
    </div>
  );
}

function Column2() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative self-stretch shrink-0" data-name="Column">
      <Row1 />
      <Row2 />
    </div>
  );
}

function Row() {
  return (
    <div className="content-stretch flex gap-[32px] h-[730px] items-start relative shrink-0 w-full" data-name="Row">
      <Card />
      <Column2 />
    </div>
  );
}

function Component1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Component">
      <Row />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-center max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <SectionTitle />
      <Component1 />
    </div>
  );
}

function Layout5() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Layout / 376 /">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[64px] py-[112px] relative size-full">
          <Container2 />
        </div>
      </div>
    </div>
  );
}

function TaglineWrapper2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Tagline Wrapper">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">About</p>
    </div>
  );
}

function Content15() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start relative shrink-0 text-[#080509] w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[60px] tracking-[0.6px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Meet Deborah, your coach
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[20px] w-full">{`I've spent years working with leaders and professionals who wanted more from their careers and lives. What drives me is simple: helping people see what's possible when they commit to real change.`}</p>
    </div>
  );
}

function SectionTitle1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Section Title">
      <TaglineWrapper2 />
      <Content15 />
    </div>
  );
}

function ListItem() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="List Item">
      <ul className="[word-break:break-word] block flex-[1_0_0] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[0] min-w-px relative text-[#080509] text-[18px]">
        <li className="list-disc ms-[27px]">
          <span className="leading-[1.6]">15+ years of coaching experience</span>
        </li>
      </ul>
    </div>
  );
}

function ListItem1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="List Item">
      <ul className="[word-break:break-word] block flex-[1_0_0] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[0] min-w-px relative text-[#080509] text-[18px]">
        <li className="list-disc ms-[27px]">
          <span className="leading-[1.6]">500+ professionals coached</span>
        </li>
      </ul>
    </div>
  );
}

function ListItem2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="List Item">
      <ul className="[word-break:break-word] block flex-[1_0_0] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[0] min-w-px relative text-[#080509] text-[18px]">
        <li className="list-disc ms-[27px]">
          <span className="leading-[1.6]">50+ corporate engagements</span>
        </li>
      </ul>
    </div>
  );
}

function List() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="List">
      <ListItem />
      <ListItem1 />
      <ListItem2 />
    </div>
  );
}

function Content14() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-name="Content">
      <SectionTitle1 />
      <List />
    </div>
  );
}

function Actions7() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Actions">
      <div className="relative rounded-[100px] shrink-0" data-name="Button">
        <div className="content-stretch flex items-center justify-center overflow-clip px-[12px] py-[6px] relative rounded-[inherit] size-full">
          <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Learn more</p>
        </div>
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
      </div>
      <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Arrow</p>
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
          <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
              <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-start min-w-px relative" data-name="Content">
      <Content14 />
      <Actions7 />
    </div>
  );
}

function Component2() {
  return (
    <div className="content-stretch flex gap-[80px] items-center relative shrink-0 w-full" data-name="Component">
      <Content13 />
      <div className="aspect-[600/640] flex-[1_0_0] min-w-px relative rounded-[16px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgPlaceholderImage2} />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <Component2 />
    </div>
  );
}

function Layout() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Layout / 19 /">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[64px] py-[112px] relative size-full">
          <Container3 />
        </div>
      </div>
    </div>
  );
}

function TaglineWrapper3() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Tagline Wrapper">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#080509] text-[16px] text-center whitespace-nowrap">Philosophy</p>
    </div>
  );
}

function Content17() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-center relative shrink-0 text-[#080509] text-center w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[60px] tracking-[0.6px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        How I work with you
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[20px] w-full">{`Coaching isn't about fixing what's broken. It's about drawing out what's already there, waiting to be discovered. I believe in meeting you where you are and building from strength.`}</p>
    </div>
  );
}

function SectionTitle2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full" data-name="Section Title">
      <TaglineWrapper3 />
      <Content17 />
    </div>
  );
}

function Actions8() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Actions">
      <div className="relative rounded-[100px] shrink-0" data-name="Button">
        <div className="content-stretch flex items-center justify-center overflow-clip px-[12px] py-[6px] relative rounded-[inherit] size-full">
          <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Start your journey</p>
        </div>
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
      </div>
      <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Arrow</p>
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
          <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
              <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content16() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center max-w-[768px] relative shrink-0 w-full" data-name="Content">
      <SectionTitle2 />
      <Actions8 />
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-center max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <Content16 />
      <div className="aspect-[1280/738] relative rounded-[16px] shrink-0 w-full" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgPlaceholderImage3} />
      </div>
    </div>
  );
}

function Layout1() {
  return (
    <div className="bg-[#e8f0ee] relative shrink-0 w-full" data-name="Layout / 141 /">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[64px] py-[112px] relative size-full">
          <Container4 />
        </div>
      </div>
    </div>
  );
}

function TaglineWrapper4() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Tagline Wrapper">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#080509] text-[16px] text-center whitespace-nowrap">Services</p>
    </div>
  );
}

function Content18() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-center relative shrink-0 text-[#080509] text-center w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[60px] tracking-[0.6px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Coaching for growth
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[20px] w-full">Two paths, one destination</p>
    </div>
  );
}

function SectionTitle3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[768px] relative shrink-0 w-full" data-name="Section Title">
      <TaglineWrapper4 />
      <Content18 />
    </div>
  );
}

function TaglineWrapper5() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Tagline Wrapper">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Corporate</p>
    </div>
  );
}

function Content20() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start relative shrink-0 text-[#080509] w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[48px] tracking-[0.48px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Corporate coaching
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">Leadership development, executive coaching, and team effectiveness for organizations ready to grow</p>
    </div>
  );
}

function ContentTop5() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content Top">
      <TaglineWrapper5 />
      <Content20 />
    </div>
  );
}

function Actions9() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-name="Actions">
      <div className="relative rounded-[100px] shrink-0" data-name="Button">
        <div className="content-stretch flex items-center justify-center overflow-clip px-[12px] py-[6px] relative rounded-[inherit] size-full">
          <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Explore</p>
        </div>
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
      </div>
      <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Arrow</p>
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
          <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
              <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content19() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Content">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-start justify-center p-[48px] relative size-full">
          <ContentTop5 />
          <Actions9 />
        </div>
      </div>
    </div>
  );
}

function Image() {
  return (
    <div className="content-stretch flex flex-col h-[360px] items-center justify-end relative shrink-0 w-full" data-name="Image">
      <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage4} />
      </div>
    </div>
  );
}

function Card5() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[16px]" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Content19 />
        <Image />
      </div>
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[17px]" />
    </div>
  );
}

function TaglineWrapper6() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Tagline Wrapper">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Personal</p>
    </div>
  );
}

function Content22() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start relative shrink-0 text-[#080509] w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[48px] tracking-[0.48px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Personal life coaching
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">Confidence, clarity, and direction for professionals seeking meaningful personal transformation</p>
    </div>
  );
}

function ContentTop6() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content Top">
      <TaglineWrapper6 />
      <Content22 />
    </div>
  );
}

function Actions10() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-name="Actions">
      <div className="relative rounded-[100px] shrink-0" data-name="Button">
        <div className="content-stretch flex items-center justify-center overflow-clip px-[12px] py-[6px] relative rounded-[inherit] size-full">
          <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Explore</p>
        </div>
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
      </div>
      <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Arrow</p>
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
          <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
              <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content21() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Content">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-start justify-center p-[48px] relative size-full">
          <ContentTop6 />
          <Actions10 />
        </div>
      </div>
    </div>
  );
}

function Image1() {
  return (
    <div className="content-stretch flex flex-col h-[360px] items-center justify-end relative shrink-0 w-full" data-name="Image">
      <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage5} />
      </div>
    </div>
  );
}

function Card6() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[16px]" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Content21 />
        <Image1 />
      </div>
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[17px]" />
    </div>
  );
}

function Row3() {
  return (
    <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-name="Row">
      <Card5 />
      <Card6 />
    </div>
  );
}

function Component3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Component">
      <Row3 />
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-center max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <SectionTitle3 />
      <Component3 />
    </div>
  );
}

function Layout4() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Layout / 360 /">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[64px] py-[112px] relative size-full">
          <Container5 />
        </div>
      </div>
    </div>
  );
}

function TaglineWrapper7() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Tagline Wrapper">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#080509] text-[16px] text-center whitespace-nowrap">Corporate</p>
    </div>
  );
}

function Content23() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-center relative shrink-0 text-[#080509] text-center w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[60px] tracking-[0.6px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Coaching for leaders
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[20px] w-full">Build teams that win together</p>
    </div>
  );
}

function SectionTitle4() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[768px] relative shrink-0 w-full" data-name="Section Title">
      <TaglineWrapper7 />
      <Content23 />
    </div>
  );
}

function TaglineWrapper8() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Tagline Wrapper">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Executive</p>
    </div>
  );
}

function Content25() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start relative shrink-0 text-[#080509] w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[48px] tracking-[0.48px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Executive coaching
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">Work one-on-one with senior leaders to sharpen decision-making, build presence, and navigate organizational change with clarity and confidence.</p>
    </div>
  );
}

function ContentTop7() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content Top">
      <TaglineWrapper8 />
      <Content25 />
    </div>
  );
}

function Actions11() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-name="Actions">
      <div className="relative rounded-[100px] shrink-0" data-name="Button">
        <div className="content-stretch flex items-center justify-center overflow-clip px-[12px] py-[6px] relative rounded-[inherit] size-full">
          <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Discuss</p>
        </div>
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
      </div>
      <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Arrow</p>
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
          <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
              <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content24() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Content">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-start justify-center p-[48px] relative size-full">
          <ContentTop7 />
          <Actions11 />
        </div>
      </div>
    </div>
  );
}

function Image2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-w-px relative" data-name="Image">
      <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage6} />
      </div>
    </div>
  );
}

function Card7() {
  return (
    <div className="bg-[#f2f2f2] flex-[1_0_0] h-[640px] min-w-px relative rounded-[16px]" data-name="Card">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit] size-full">
        <Content24 />
        <Image2 />
      </div>
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[17px]" />
    </div>
  );
}

function Row4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Row">
      <Card7 />
    </div>
  );
}

function Component4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Component">
      <Row4 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-center max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <SectionTitle4 />
      <Component4 />
    </div>
  );
}

function Layout2() {
  return (
    <div className="bg-[#f2f2f2] relative shrink-0 w-full" data-name="Layout / 358 /">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[64px] py-[112px] relative size-full">
          <Container6 />
        </div>
      </div>
    </div>
  );
}

function TaglineWrapper9() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Tagline Wrapper">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#080509] text-[16px] text-center whitespace-nowrap">Personal</p>
    </div>
  );
}

function Content26() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-center relative shrink-0 text-[#080509] text-center w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[60px] tracking-[0.6px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Coaching for your life
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[20px] w-full">Find clarity in what matters most and build the confidence to pursue it</p>
    </div>
  );
}

function SectionTitle5() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[768px] relative shrink-0 w-full" data-name="Section Title">
      <TaglineWrapper9 />
      <Content26 />
    </div>
  );
}

function TaglineWrapper10() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Tagline Wrapper">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Growth</p>
    </div>
  );
}

function Content28() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start relative shrink-0 text-[#080509] w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[48px] tracking-[0.48px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Personal life coaching
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">{`Gain confidence, set meaningful goals, and create accountability that sticks. Whether you're navigating a career shift or building a stronger sense of self, we work together to unlock what's holding you back.`}</p>
    </div>
  );
}

function ContentTop8() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content Top">
      <TaglineWrapper10 />
      <Content28 />
    </div>
  );
}

function Actions12() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-name="Actions">
      <div className="relative rounded-[100px] shrink-0" data-name="Button">
        <div className="content-stretch flex items-center justify-center overflow-clip px-[12px] py-[6px] relative rounded-[inherit] size-full">
          <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Explore</p>
        </div>
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
      </div>
      <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Arrow</p>
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
          <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
              <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content27() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Content">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-start justify-center p-[48px] relative size-full">
          <ContentTop8 />
          <Actions12 />
        </div>
      </div>
    </div>
  );
}

function Image3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-w-px relative" data-name="Image">
      <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage7} />
      </div>
    </div>
  );
}

function Card8() {
  return (
    <div className="bg-[#f2f2f2] flex-[1_0_0] h-[640px] min-w-px relative rounded-[16px]" data-name="Card">
      <div className="content-stretch flex items-start overflow-clip relative rounded-[inherit] size-full">
        <Content27 />
        <Image3 />
      </div>
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[17px]" />
    </div>
  );
}

function Row5() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Row">
      <Card8 />
    </div>
  );
}

function Component5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Component">
      <Row5 />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-center max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <SectionTitle5 />
      <Component5 />
    </div>
  );
}

function Layout3() {
  return (
    <div className="bg-[#f2f2f2] relative shrink-0 w-full" data-name="Layout / 358 /">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[64px] py-[112px] relative size-full">
          <Container7 />
        </div>
      </div>
    </div>
  );
}

function TaglineWrapper11() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Tagline Wrapper">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Impact</p>
    </div>
  );
}

function Content31() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start relative shrink-0 text-[#080509] w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[60px] tracking-[0.6px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Measured results from years of coaching
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[20px] w-full">These numbers reflect real transformations. Leaders who found their voice. Professionals who built careers aligned with their values. Organizations that learned to lead differently.</p>
    </div>
  );
}

function SectionTitle6() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Section Title">
      <TaglineWrapper11 />
      <Content31 />
    </div>
  );
}

function Actions13() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Actions">
      <div className="content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[100px] shrink-0" data-name="Button">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Learn</p>
      </div>
      <div className="content-stretch flex gap-[8px] items-center justify-center relative rounded-[100px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Arrow</p>
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
          <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
              <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content30() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-start max-w-[400px] min-w-px relative" data-name="Content">
      <SectionTitle6 />
      <Actions13 />
    </div>
  );
}

function Content32() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[26px] tracking-[0.26px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Years coaching leaders
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">Dedicated to developing people and organizations</p>
    </div>
  );
}

function Stat() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[16px]" data-name="Stat">
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[48px] items-start p-[32px] relative size-full text-[#080509]">
        <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[1.3] relative shrink-0 text-[80px] w-full" style={{ fontVariationSettings: '"wdth" 100' }}>
          15+
        </p>
        <Content32 />
      </div>
    </div>
  );
}

function Content33() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[26px] tracking-[0.26px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Professionals transformed
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">Across industries and career stages</p>
    </div>
  );
}

function Stat1() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[16px]" data-name="Stat">
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[48px] items-start p-[32px] relative size-full text-[#080509]">
        <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[1.3] relative shrink-0 text-[80px] w-full" style={{ fontVariationSettings: '"wdth" 100' }}>
          500+
        </p>
        <Content33 />
      </div>
    </div>
  );
}

function Row6() {
  return (
    <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-name="Row">
      <Stat />
      <Stat1 />
    </div>
  );
}

function Content34() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[26px] tracking-[0.26px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Corporate engagements
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">Building stronger teams and leadership cultures</p>
    </div>
  );
}

function Stat2() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[16px]" data-name="Stat">
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[48px] items-start p-[32px] relative size-full text-[#080509]">
        <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[1.3] relative shrink-0 text-[80px] w-full" style={{ fontVariationSettings: '"wdth" 100' }}>
          50+
        </p>
        <Content34 />
      </div>
    </div>
  );
}

function Content35() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[26px] tracking-[0.26px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Report lasting change
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">Six months after coaching ends</p>
    </div>
  );
}

function Stat3() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[16px]" data-name="Stat">
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[48px] items-start p-[32px] relative size-full text-[#080509]">
        <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[1.3] relative shrink-0 text-[80px] w-full" style={{ fontVariationSettings: '"wdth" 100' }}>
          90%
        </p>
        <Content35 />
      </div>
    </div>
  );
}

function Row7() {
  return (
    <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-name="Row">
      <Stat2 />
      <Stat3 />
    </div>
  );
}

function Stats() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-start min-w-px relative" data-name="Stats">
      <Row6 />
      <Row7 />
    </div>
  );
}

function Content29() {
  return (
    <div className="content-stretch flex gap-[80px] items-center relative shrink-0 w-full" data-name="Content">
      <Content30 />
      <Stats />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <Content29 />
    </div>
  );
}

function Stats1() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Stats / 31 /">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[64px] py-[112px] relative size-full">
          <Container8 />
        </div>
      </div>
    </div>
  );
}

function TabsContent() {
  return (
    <div className="aspect-[600/600] content-stretch flex flex-[1_0_0] gap-[8px] items-center min-w-px relative" data-name="Tabs Content">
      <div className="flex-[1_0_0] h-full min-w-px relative rounded-[16px]" data-name="Tab Pane 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgTabPane1} />
      </div>
    </div>
  );
}

function TaglineWrapper12() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Tagline Wrapper">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Experience</p>
    </div>
  );
}

function Content37() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start relative shrink-0 text-[#080509] w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[60px] tracking-[0.6px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Where coaching meets real business
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[20px] w-full">{`I've worked with organizations navigating change, leaders stepping into bigger roles, and professionals rebuilding their careers. Each engagement leaves something behind: stronger teams, clearer vision, and people who know what they're capable of.`}</p>
    </div>
  );
}

function SectionTitle7() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Section Title">
      <TaglineWrapper12 />
      <Content37 />
    </div>
  );
}

function TabLink() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start py-[16px] relative shrink-0 w-full" data-name="Tab link">
      <div aria-hidden className="absolute border-[rgba(8,5,9,0.15)] border-b border-solid inset-0 pointer-events-none" />
      <p className="[word-break:break-word] font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[#080509] text-[32px] tracking-[0.32px] w-[616px]" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Leadership programs
      </p>
      <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[18px] w-[616px]">Multi-month development initiatives designed to shift how leaders think and lead</p>
    </div>
  );
}

function TabLink1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start py-[16px] relative shrink-0 w-full" data-name="Tab link">
      <div aria-hidden className="absolute border-[rgba(8,5,9,0.15)] border-b border-solid inset-0 pointer-events-none" />
      <p className="[word-break:break-word] font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[#080509] text-[32px] tracking-[0.32px] w-[616px]" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Executive coaching
      </p>
      <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[18px] w-[616px]">One-on-one work with senior leaders facing complex decisions and organizational transitions</p>
    </div>
  );
}

function TabLink2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start py-[16px] relative shrink-0 w-full" data-name="Tab link">
      <div aria-hidden className="absolute border-[rgba(8,5,9,0.15)] border-b border-solid inset-0 pointer-events-none" />
      <p className="[word-break:break-word] font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[#080509] text-[32px] tracking-[0.32px] w-[616px]" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Team effectiveness
      </p>
      <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[18px] w-[616px]">Workshops and coaching that help teams communicate better and perform together</p>
    </div>
  );
}

function TabsMenu() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Tabs Menu">
      <TabLink />
      <TabLink1 />
      <TabLink2 />
    </div>
  );
}

function Actions14() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Actions">
      <div className="relative rounded-[100px] shrink-0" data-name="Button">
        <div className="content-stretch flex items-center justify-center overflow-clip px-[12px] py-[6px] relative rounded-[inherit] size-full">
          <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Explore</p>
        </div>
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
      </div>
      <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Arrow</p>
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
          <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
              <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content36() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-start min-w-px relative" data-name="Content">
      <SectionTitle7 />
      <TabsMenu />
      <Actions14 />
    </div>
  );
}

function Component6() {
  return (
    <div className="content-stretch flex gap-[80px] items-center relative shrink-0 w-full" data-name="Component">
      <TabsContent />
      <Content36 />
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <Component6 />
    </div>
  );
}

function Layout7() {
  return (
    <div className="bg-[#e8f0ee] relative shrink-0 w-full" data-name="Layout / 494 /">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[64px] py-[112px] relative size-full">
          <Container9 />
        </div>
      </div>
    </div>
  );
}

function TaglineWrapper13() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Tagline Wrapper">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#080509] text-[16px] text-center whitespace-nowrap">Work</p>
    </div>
  );
}

function Content38() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-center relative shrink-0 text-[#080509] text-center w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[60px] tracking-[0.6px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Coaching in action
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[20px] w-full">Real projects, real results</p>
    </div>
  );
}

function SectionTitle8() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[768px] relative shrink-0 w-full" data-name="Section Title">
      <TaglineWrapper13 />
      <Content38 />
    </div>
  );
}

function Text() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[#080509] w-full" data-name="Text">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[32px] tracking-[0.32px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Building a leadership culture
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">A mid-sized tech company transformed how leaders develop their teams</p>
    </div>
  );
}

function Tags() {
  return (
    <div className="content-start flex flex-wrap gap-[8px] h-[29px] items-start relative shrink-0 w-full" data-name="Tags">
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex items-start px-[10px] py-[4px] relative rounded-[100px] shrink-0" data-name="Tag">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Corporate</p>
      </div>
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex items-start px-[10px] py-[4px] relative rounded-[100px] shrink-0" data-name="Tag">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Leadership</p>
      </div>
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex items-start px-[10px] py-[4px] relative rounded-[100px] shrink-0" data-name="Tag">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Culture</p>
      </div>
    </div>
  );
}

function ContentTop9() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Content Top">
      <Text />
      <Tags />
    </div>
  );
}

function Actions15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Actions">
      <div className="content-stretch flex gap-[8px] items-center justify-center relative rounded-[100px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">View project</p>
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
          <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
              <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content40() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <ContentTop9 />
        <Actions15 />
      </div>
    </div>
  );
}

function Card9() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[16px]" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="aspect-[405.3333435058594/228] relative shrink-0 w-full" data-name="Placeholder Image">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage8} />
        </div>
        <Content40 />
      </div>
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[17px]" />
    </div>
  );
}

function Text1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[#080509] w-full" data-name="Text">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[32px] tracking-[0.32px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Career transition coaching
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">A director found clarity and confidence to move into a new industry</p>
    </div>
  );
}

function Tags1() {
  return (
    <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="Tags">
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex items-start px-[10px] py-[4px] relative rounded-[100px] shrink-0" data-name="Tag">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Personal</p>
      </div>
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex items-start px-[10px] py-[4px] relative rounded-[100px] shrink-0" data-name="Tag">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Career</p>
      </div>
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex items-start px-[10px] py-[4px] relative rounded-[100px] shrink-0" data-name="Tag">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Confidence</p>
      </div>
    </div>
  );
}

function ContentTop10() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Content Top">
      <Text1 />
      <Tags1 />
    </div>
  );
}

function Actions16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Actions">
      <div className="content-stretch flex gap-[8px] items-center justify-center relative rounded-[100px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">View project</p>
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
          <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
              <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content41() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <ContentTop10 />
        <Actions16 />
      </div>
    </div>
  );
}

function Card10() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[16px]" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="aspect-[405.33331298828125/228] relative shrink-0 w-full" data-name="Placeholder Image">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage9} />
        </div>
        <Content41 />
      </div>
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[17px]" />
    </div>
  );
}

function Text2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[#080509] w-full" data-name="Text">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[32px] tracking-[0.32px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Executive presence workshop
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">Senior leaders sharpened their communication and impact across the organization</p>
    </div>
  );
}

function Tags2() {
  return (
    <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="Tags">
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex items-start px-[10px] py-[4px] relative rounded-[100px] shrink-0" data-name="Tag">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Corporate</p>
      </div>
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex items-start px-[10px] py-[4px] relative rounded-[100px] shrink-0" data-name="Tag">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Workshops</p>
      </div>
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex items-start px-[10px] py-[4px] relative rounded-[100px] shrink-0" data-name="Tag">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Leadership</p>
      </div>
    </div>
  );
}

function ContentTop11() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Content Top">
      <Text2 />
      <Tags2 />
    </div>
  );
}

function Actions17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Actions">
      <div className="content-stretch flex gap-[8px] items-center justify-center relative rounded-[100px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">View project</p>
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
          <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
              <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content42() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <ContentTop11 />
        <Actions17 />
      </div>
    </div>
  );
}

function Card11() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[16px]" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="aspect-[405.33331298828125/228] relative shrink-0 w-full" data-name="Placeholder Image">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage10} />
        </div>
        <Content42 />
      </div>
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[17px]" />
    </div>
  );
}

function Row8() {
  return (
    <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-name="Row">
      <Card9 />
      <Card10 />
      <Card11 />
    </div>
  );
}

function PortfolioList() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Portfolio List">
      <Row8 />
    </div>
  );
}

function Actions18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Actions">
      <div className="content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[100px] shrink-0" data-name="Button">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">View all</p>
      </div>
    </div>
  );
}

function Content39() {
  return (
    <div className="content-stretch flex flex-col gap-[64px] items-center relative shrink-0 w-full" data-name="Content">
      <PortfolioList />
      <Actions18 />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-center max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <SectionTitle8 />
      <Content39 />
    </div>
  );
}

function Portfolio() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Portfolio / 13 /">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[64px] py-[112px] relative size-full">
          <Container10 />
        </div>
      </div>
    </div>
  );
}

function SectionTitle9() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-center max-w-[768px] relative shrink-0 text-[#080509] text-center w-full" data-name="Section Title">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[60px] tracking-[0.6px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        What clients say
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[20px] w-full">{`Hear from people who've worked with me`}</p>
    </div>
  );
}

function Stars() {
  return (
    <div className="h-[18.889px] relative shrink-0 w-[116px]" data-name="Stars">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 116 18.8889">
        <g clipPath="url(#clip0_4_1210)" id="Stars">
          <path d={svgPaths.p23629f00} fill="var(--fill-0, #080509)" id="Vector" />
          <path d={svgPaths.p84d7480} fill="var(--fill-0, #080509)" id="Vector_2" />
          <path d={svgPaths.p24418170} fill="var(--fill-0, #080509)" id="Vector_3" />
          <path d={svgPaths.p28ff5800} fill="var(--fill-0, #080509)" id="Vector_4" />
          <path d={svgPaths.p32177b30} fill="var(--fill-0, #080509)" id="Vector_5" />
        </g>
        <defs>
          <clipPath id="clip0_4_1210">
            <rect fill="white" height="18.8889" width="116" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Content44() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0" data-name="Content">
      <Stars />
      <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[20px] w-[352px]">{`"Deborah helped me see that my doubts weren't facts. In six months, I went from considering leaving my role to stepping into a promotion I didn't think was possible."`}</p>
    </div>
  );
}

function AvatarContent() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start leading-[1.6] min-w-px relative text-[#080509] text-[18px]" data-name="Avatar Content">
      <p className="font-['Merriweather_Sans:Bold',sans-serif] font-bold relative shrink-0 w-full">Sarah Mitchell</p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal relative shrink-0 w-full">Director, Financial Services</p>
    </div>
  );
}

function Avatar() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Avatar">
      <div className="relative shrink-0 size-[48px]" data-name="Avatar Image">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="48" src={imgAvatarImage} width="48" />
      </div>
      <AvatarContent />
    </div>
  );
}

function Column3() {
  return (
    <div className="bg-[#e8f0ee] flex-[1_0_0] min-w-px relative rounded-[16px]" data-name="Column">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start p-[32px] relative size-full">
          <Content44 />
          <Avatar />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Stars1() {
  return (
    <div className="h-[18.889px] relative shrink-0 w-[116px]" data-name="Stars">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 116 18.8889">
        <g clipPath="url(#clip0_4_1210)" id="Stars">
          <path d={svgPaths.p23629f00} fill="var(--fill-0, #080509)" id="Vector" />
          <path d={svgPaths.p84d7480} fill="var(--fill-0, #080509)" id="Vector_2" />
          <path d={svgPaths.p24418170} fill="var(--fill-0, #080509)" id="Vector_3" />
          <path d={svgPaths.p28ff5800} fill="var(--fill-0, #080509)" id="Vector_4" />
          <path d={svgPaths.p32177b30} fill="var(--fill-0, #080509)" id="Vector_5" />
        </g>
        <defs>
          <clipPath id="clip0_4_1210">
            <rect fill="white" height="18.8889" width="116" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Content45() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0" data-name="Content">
      <Stars1 />
      <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[20px] w-[352px]">{`"The coaching wasn't about fixing me. It was about drawing out what was already there. That shift changed everything about how I lead."`}</p>
    </div>
  );
}

function AvatarContent1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start leading-[1.6] min-w-px relative text-[#080509] text-[18px]" data-name="Avatar Content">
      <p className="font-['Merriweather_Sans:Bold',sans-serif] font-bold relative shrink-0 w-full">James Chen</p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal relative shrink-0 w-full">VP Operations, Manufacturing</p>
    </div>
  );
}

function Avatar1() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Avatar">
      <div className="relative shrink-0 size-[48px]" data-name="Avatar Image">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="48" src={imgAvatarImage1} width="48" />
      </div>
      <AvatarContent1 />
    </div>
  );
}

function Column4() {
  return (
    <div className="bg-[#e8f0ee] flex-[1_0_0] min-w-px relative rounded-[16px]" data-name="Column">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start p-[32px] relative size-full">
          <Content45 />
          <Avatar1 />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Stars2() {
  return (
    <div className="h-[18.889px] relative shrink-0 w-[116px]" data-name="Stars">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 116 18.8889">
        <g clipPath="url(#clip0_4_1210)" id="Stars">
          <path d={svgPaths.p23629f00} fill="var(--fill-0, #080509)" id="Vector" />
          <path d={svgPaths.p84d7480} fill="var(--fill-0, #080509)" id="Vector_2" />
          <path d={svgPaths.p24418170} fill="var(--fill-0, #080509)" id="Vector_3" />
          <path d={svgPaths.p28ff5800} fill="var(--fill-0, #080509)" id="Vector_4" />
          <path d={svgPaths.p32177b30} fill="var(--fill-0, #080509)" id="Vector_5" />
        </g>
        <defs>
          <clipPath id="clip0_4_1210">
            <rect fill="white" height="18.8889" width="116" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Content46() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0" data-name="Content">
      <Stars2 />
      <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[20px] w-[352px]">{`"I came in uncertain about my next move. I left with a clear plan and the confidence to execute it. That's rare."`}</p>
    </div>
  );
}

function AvatarContent2() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start leading-[1.6] min-w-px relative text-[#080509] text-[18px]" data-name="Avatar Content">
      <p className="font-['Merriweather_Sans:Bold',sans-serif] font-bold relative shrink-0 w-full">Rachel Thompson</p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal relative shrink-0 w-full">Founder, Consulting Firm</p>
    </div>
  );
}

function Avatar2() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Avatar">
      <div className="relative shrink-0 size-[48px]" data-name="Avatar Image">
        <img alt="" className="absolute block inset-0 max-w-none size-full" height="48" src={imgAvatarImage2} width="48" />
      </div>
      <AvatarContent2 />
    </div>
  );
}

function Column5() {
  return (
    <div className="bg-[#e8f0ee] flex-[1_0_0] min-w-px relative rounded-[16px]" data-name="Column">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start p-[32px] relative size-full">
          <Content46 />
          <Avatar2 />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Row9() {
  return (
    <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-name="Row">
      <Column3 />
      <Column4 />
      <Column5 />
    </div>
  );
}

function Content43() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <Row9 />
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-center max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <SectionTitle9 />
      <Content43 />
    </div>
  );
}

function Testimonial() {
  return (
    <div className="bg-[#e8f0ee] relative shrink-0 w-full" data-name="Testimonial / 17 /">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[64px] py-[112px] relative size-full">
          <Container11 />
        </div>
      </div>
    </div>
  );
}

function TaglineWrapper14() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Tagline Wrapper">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#080509] text-[16px] text-center whitespace-nowrap">Reading</p>
    </div>
  );
}

function Content48() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-center relative shrink-0 text-[#080509] text-center w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[60px] tracking-[0.6px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        What shapes how I coach
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[20px] w-full">{`I'm a reader. Always have been. Books on leadership, psychology, and human potential inform everything I do. Here's what's on my shelf and in my thinking.`}</p>
    </div>
  );
}

function SectionTitle10() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full" data-name="Section Title">
      <TaglineWrapper14 />
      <Content48 />
    </div>
  );
}

function Actions19() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0" data-name="Actions">
      <div className="relative rounded-[100px] shrink-0" data-name="Button">
        <div className="content-stretch flex items-center justify-center overflow-clip px-[12px] py-[6px] relative rounded-[inherit] size-full">
          <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Explore</p>
        </div>
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
      </div>
      <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative rounded-[100px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Arrow</p>
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
          <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
              <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content47() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center max-w-[768px] relative shrink-0 w-full" data-name="Content">
      <SectionTitle10 />
      <Actions19 />
    </div>
  );
}

function TabLink3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Tab link">
      <div aria-hidden className="absolute border-[rgba(8,5,9,0.15)] border-b border-solid inset-0 pointer-events-none" />
      <p className="[word-break:break-word] font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[#080509] text-[40px] tracking-[0.4px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Leadership and vision
      </p>
      <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[18px] w-full">How great leaders think differently and inspire others to follow. These books shaped my understanding of what real leadership looks like.</p>
    </div>
  );
}

function TabLink4() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Tab link">
      <div aria-hidden className="absolute border-[rgba(8,5,9,0.15)] border-b border-solid inset-0 pointer-events-none" />
      <p className="[word-break:break-word] font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[#080509] text-[40px] tracking-[0.4px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Personal development
      </p>
      <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[18px] w-full">The psychology of change, habit, and human potential. Essential reading for anyone serious about growth.</p>
    </div>
  );
}

function TabLink5() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="Tab link">
      <div aria-hidden className="absolute border-[rgba(8,5,9,0.15)] border-b border-solid inset-0 pointer-events-none" />
      <p className="[word-break:break-word] font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[#080509] text-[40px] tracking-[0.4px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        People and culture
      </p>
      <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[18px] w-full">Understanding how people work together, what builds trust, and how organizations create environments where people thrive.</p>
    </div>
  );
}

function TabsMenu1() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0 w-[616px]" data-name="Tabs Menu">
      <TabLink3 />
      <TabLink4 />
      <TabLink5 />
    </div>
  );
}

function TabsContent1() {
  return (
    <div className="aspect-[600/600] content-stretch flex flex-[1_0_0] gap-[8px] items-center min-w-px relative" data-name="Tabs Content">
      <div className="flex-[1_0_0] h-full min-w-px relative rounded-[16px]" data-name="Tab Pane 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgTabPane2} />
      </div>
    </div>
  );
}

function Component7() {
  return (
    <div className="content-stretch flex gap-[80px] items-center relative shrink-0 w-full" data-name="Component">
      <div className="flex flex-row items-center self-stretch">
        <TabsMenu1 />
      </div>
      <TabsContent1 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-center max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <Content47 />
      <Component7 />
    </div>
  );
}

function Layout6() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Layout / 491 /">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[64px] py-[112px] relative size-full">
          <Container12 />
        </div>
      </div>
    </div>
  );
}

function TaglineWrapper15() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Tagline Wrapper">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#080509] text-[16px] text-center whitespace-nowrap">Insights</p>
    </div>
  );
}

function Content49() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-center relative shrink-0 text-[#080509] text-center w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[60px] tracking-[0.6px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Thoughts on coaching and growth
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[20px] w-full">Reflections on leadership, change, and what it takes to grow</p>
    </div>
  );
}

function SectionTitle11() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[768px] relative shrink-0 w-full" data-name="Section Title">
      <TaglineWrapper15 />
      <Content49 />
    </div>
  );
}

function Info() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Info">
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex items-start px-[10px] py-[4px] relative rounded-[100px] shrink-0" data-name="Tag">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Leadership</p>
      </div>
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">8 min read</p>
    </div>
  );
}

function Content53() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[#080509] w-[368px]" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[32px] tracking-[0.32px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        The confidence gap nobody talks about
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">Why capable leaders doubt themselves and what actually changes that</p>
    </div>
  );
}

function Content52() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Content">
      <Info />
      <Content53 />
    </div>
  );
}

function Content51() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <Content52 />
        <div className="content-stretch flex gap-[8px] items-center justify-center relative rounded-[100px] shrink-0" data-name="Button">
          <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Read more</p>
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
            <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
                <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card12() {
  return (
    <div className="bg-[#f2f2f2] flex-[1_0_0] min-w-px relative rounded-[16px]" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="aspect-[405.3333435058594/270] relative shrink-0 w-full" data-name="Placeholder Image">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage1} />
        </div>
        <Content51 />
      </div>
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[17px]" />
    </div>
  );
}

function Info1() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Info">
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex items-start px-[10px] py-[4px] relative rounded-[100px] shrink-0" data-name="Tag">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Career</p>
      </div>
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">6 min read</p>
    </div>
  );
}

function Content56() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[#080509] w-[368px]" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[32px] tracking-[0.32px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>{`Finding clarity when your path isn't clear`}</p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">A framework for making career decisions that feel right</p>
    </div>
  );
}

function Content55() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Content">
      <Info1 />
      <Content56 />
    </div>
  );
}

function Content54() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <Content55 />
        <div className="content-stretch flex gap-[8px] items-center justify-center relative rounded-[100px] shrink-0" data-name="Button">
          <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Read more</p>
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
            <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
                <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card13() {
  return (
    <div className="bg-[#f2f2f2] flex-[1_0_0] min-w-px relative rounded-[16px]" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="aspect-[405.33331298828125/270] relative shrink-0 w-full" data-name="Placeholder Image">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage11} />
        </div>
        <Content54 />
      </div>
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[17px]" />
    </div>
  );
}

function Info2() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Info">
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex items-start px-[10px] py-[4px] relative rounded-[100px] shrink-0" data-name="Tag">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Growth</p>
      </div>
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">7 min read</p>
    </div>
  );
}

function Content59() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[#080509] w-[368px]" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[32px] tracking-[0.32px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        What accountability actually means
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">How to build it without guilt or pressure</p>
    </div>
  );
}

function Content58() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Content">
      <Info2 />
      <Content59 />
    </div>
  );
}

function Content57() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <Content58 />
        <div className="content-stretch flex gap-[8px] items-center justify-center relative rounded-[100px] shrink-0" data-name="Button">
          <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Read more</p>
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
            <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
                <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card14() {
  return (
    <div className="bg-[#f2f2f2] flex-[1_0_0] min-w-px relative rounded-[16px]" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="aspect-[405.33331298828125/270] relative shrink-0 w-full" data-name="Placeholder Image">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage12} />
        </div>
        <Content57 />
      </div>
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[17px]" />
    </div>
  );
}

function Row10() {
  return (
    <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-name="Row">
      <Card12 />
      <Card13 />
      <Card14 />
    </div>
  );
}

function Content50() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <Row10 />
    </div>
  );
}

function Actions20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Actions">
      <div className="content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[100px] shrink-0" data-name="Button">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">View all</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-center max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <SectionTitle11 />
      <Content50 />
      <Actions20 />
    </div>
  );
}

function Blog() {
  return (
    <div className="bg-[#f2f2f2] relative shrink-0 w-full" data-name="Blog / 36 /">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[64px] py-[112px] relative size-full">
          <Container13 />
        </div>
      </div>
    </div>
  );
}

function TaglineWrapper16() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Tagline Wrapper">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#080509] text-[16px] text-center whitespace-nowrap">Resources</p>
    </div>
  );
}

function Content60() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-center relative shrink-0 text-[#080509] text-center w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[60px] tracking-[0.6px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Tools for your growth
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[20px] w-full">Free guides and worksheets to support your development</p>
    </div>
  );
}

function SectionTitle12() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center max-w-[768px] relative shrink-0 w-full" data-name="Section Title">
      <TaglineWrapper16 />
      <Content60 />
    </div>
  );
}

function Info3() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Info">
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex items-start px-[10px] py-[4px] relative rounded-[100px] shrink-0" data-name="Tag">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Leadership</p>
      </div>
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">PDF guide</p>
    </div>
  );
}

function Content64() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[#080509] w-[368px]" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[32px] tracking-[0.32px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Five questions every leader should ask
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">A practical guide to clarifying your leadership vision</p>
    </div>
  );
}

function Content63() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Content">
      <Info3 />
      <Content64 />
    </div>
  );
}

function Content62() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <Content63 />
        <div className="content-stretch flex gap-[8px] items-center justify-center relative rounded-[100px] shrink-0" data-name="Button">
          <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Download</p>
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
            <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
                <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card15() {
  return (
    <div className="bg-[#f2f2f2] flex-[1_0_0] min-w-px relative rounded-[16px]" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="aspect-[405.3333435058594/270] relative shrink-0 w-full" data-name="Placeholder Image">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage7} />
        </div>
        <Content62 />
      </div>
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[17px]" />
    </div>
  );
}

function Info4() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Info">
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex items-start px-[10px] py-[4px] relative rounded-[100px] shrink-0" data-name="Tag">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Personal</p>
      </div>
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Worksheet</p>
    </div>
  );
}

function Content67() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[#080509] w-[368px]" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[32px] tracking-[0.32px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Your values and career alignment worksheet
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">Discover what matters most and how your work aligns with it</p>
    </div>
  );
}

function Content66() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Content">
      <Info4 />
      <Content67 />
    </div>
  );
}

function Content65() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <Content66 />
        <div className="content-stretch flex gap-[8px] items-center justify-center relative rounded-[100px] shrink-0" data-name="Button">
          <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Download</p>
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
            <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
                <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card16() {
  return (
    <div className="bg-[#f2f2f2] flex-[1_0_0] min-w-px relative rounded-[16px]" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="aspect-[405.33331298828125/270] relative shrink-0 w-full" data-name="Placeholder Image">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPlaceholderImage13} />
        </div>
        <Content65 />
      </div>
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[17px]" />
    </div>
  );
}

function Info5() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Info">
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex items-start px-[10px] py-[4px] relative rounded-[100px] shrink-0" data-name="Tag">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-0 pointer-events-none rounded-[100px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Growth</p>
      </div>
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Workbook</p>
    </div>
  );
}

function Content70() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[#080509] w-[368px]" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[32px] tracking-[0.32px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Thirty days of coaching reflections
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">Daily prompts to deepen your self-awareness and growth</p>
    </div>
  );
}

function Content69() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Content">
      <Info5 />
      <Content70 />
    </div>
  );
}

function Content68() {
  return (
    <div className="relative shrink-0 w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[24px] relative size-full">
        <Content69 />
        <div className="content-stretch flex gap-[8px] items-center justify-center relative rounded-[100px] shrink-0" data-name="Button">
          <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Download</p>
          <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
            <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
                <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card17() {
  return (
    <div className="bg-[#f2f2f2] flex-[1_0_0] min-w-px relative rounded-[16px]" data-name="Card">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="aspect-[405.33331298828125/270] relative shrink-0 w-full" data-name="Placeholder Image">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgTabPane2} />
        </div>
        <Content68 />
      </div>
      <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[17px]" />
    </div>
  );
}

function Row11() {
  return (
    <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-name="Row">
      <Card15 />
      <Card16 />
      <Card17 />
    </div>
  );
}

function Content61() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content">
      <Row11 />
    </div>
  );
}

function Actions21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Actions">
      <div className="content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[100px] shrink-0" data-name="Button">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">View all</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-center max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <SectionTitle12 />
      <Content61 />
      <Actions21 />
    </div>
  );
}

function Blog1() {
  return (
    <div className="bg-[#f2f2f2] relative shrink-0 w-full" data-name="Blog / 36 /">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[64px] py-[112px] relative size-full">
          <Container14 />
        </div>
      </div>
    </div>
  );
}

function SectionTitle13() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-center max-w-[768px] relative shrink-0 text-[#080509] text-center w-full" data-name="Section Title">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[60px] tracking-[0.6px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        FAQ
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[20px] w-full">Common questions about how I work and what to expect</p>
    </div>
  );
}

function ListItem3() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start leading-[1.6] relative shrink-0 text-[#080509] text-center w-full" data-name="List Item">
      <p className="font-['Merriweather_Sans:Bold',sans-serif] font-bold relative shrink-0 text-[20px] w-full">What happens in a coaching session?</p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal relative shrink-0 text-[18px] w-full">{`We start where you are. I listen more than I talk. Together, we explore what's working, what isn't, and what's possible. Sessions are confidential, focused, and designed around your needs.`}</p>
    </div>
  );
}

function Content72() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-center min-w-px relative" data-name="Content">
      <div className="relative shrink-0 size-[48px]" data-name="start">
        <div className="absolute inset-[24.58%_9.11%_24.58%_7.71%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39.926 24.407">
            <path d={svgPaths.p23441300} fill="var(--fill-0, #080509)" id="Vector" />
          </svg>
        </div>
      </div>
      <ListItem3 />
    </div>
  );
}

function ListItem4() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start leading-[1.6] relative shrink-0 text-[#080509] text-center w-full" data-name="List Item">
      <p className="font-['Merriweather_Sans:Bold',sans-serif] font-bold relative shrink-0 text-[20px] w-full">How long does coaching typically take?</p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal relative shrink-0 text-[18px] w-full">{`Most people see meaningful change in three to six months of regular sessions. Some work with me longer. It depends on your goals and what you're working toward.`}</p>
    </div>
  );
}

function Content73() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-center min-w-px relative" data-name="Content">
      <div className="relative shrink-0 size-[48px]" data-name="work">
        <div className="absolute inset-[7.14%_7.69%_11.88%_7.71%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.61 38.873">
            <path d={svgPaths.p28657d00} fill="var(--fill-0, #080509)" id="Vector" />
          </svg>
        </div>
      </div>
      <ListItem4 />
    </div>
  );
}

function ListItem5() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start leading-[1.6] relative shrink-0 text-[#080509] text-center w-full" data-name="List Item">
      <p className="font-['Merriweather_Sans:Bold',sans-serif] font-bold relative shrink-0 text-[20px] w-full">Is everything confidential?</p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal relative shrink-0 text-[18px] w-full">Absolutely. What you share stays between us. That trust is the foundation of everything we do.</p>
    </div>
  );
}

function Content74() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-center min-w-px relative" data-name="Content">
      <div className="relative shrink-0 size-[48px]" data-name="communication">
        <div className="absolute inset-[28.52%_3.59%_33.53%_3.59%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44.55 18.2175">
            <path d={svgPaths.p331e4b00} fill="var(--fill-0, #080509)" id="Vector" />
          </svg>
        </div>
      </div>
      <ListItem5 />
    </div>
  );
}

function Row12() {
  return (
    <div className="content-stretch flex gap-[48px] items-start overflow-clip relative shrink-0 w-full" data-name="Row">
      <Content72 />
      <Content73 />
      <Content74 />
    </div>
  );
}

function ListItem6() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start leading-[1.6] relative shrink-0 text-[#080509] text-center w-full" data-name="List Item">
      <p className="font-['Merriweather_Sans:Bold',sans-serif] font-bold relative shrink-0 text-[20px] w-full">How do we get started?</p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal relative shrink-0 text-[18px] w-full">{`We begin with a discovery call. No commitment, no pressure. Just a conversation to see if we're a good fit and what coaching could look like for you.`}</p>
    </div>
  );
}

function Content75() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-center min-w-px relative" data-name="Content">
      <div className="relative shrink-0 size-[48px]" data-name="start">
        <div className="absolute inset-[24.58%_9.11%_24.58%_7.71%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39.926 24.407">
            <path d={svgPaths.p23441300} fill="var(--fill-0, #080509)" id="Vector" />
          </svg>
        </div>
      </div>
      <ListItem6 />
    </div>
  );
}

function ListItem7() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start leading-[1.6] relative shrink-0 text-[#080509] text-center w-full" data-name="List Item">
      <p className="font-['Merriweather_Sans:Bold',sans-serif] font-bold relative shrink-0 text-[20px] w-full">Do you work with organizations too?</p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal relative shrink-0 text-[18px] w-full">Yes. I work with companies on leadership development, team effectiveness, and organizational change. Corporate engagements are customized to your specific needs.</p>
    </div>
  );
}

function Content76() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-center min-w-px relative" data-name="Content">
      <div className="relative shrink-0 size-[48px]" data-name="work">
        <div className="absolute inset-[7.14%_7.69%_11.88%_7.71%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.61 38.873">
            <path d={svgPaths.p28657d00} fill="var(--fill-0, #080509)" id="Vector" />
          </svg>
        </div>
      </div>
      <ListItem7 />
    </div>
  );
}

function ListItem8() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start leading-[1.6] relative shrink-0 text-[#080509] text-center w-full" data-name="List Item">
      <p className="font-['Merriweather_Sans:Bold',sans-serif] font-bold relative shrink-0 text-[20px] w-full">{`What if I'm not sure coaching is right for me?`}</p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal relative shrink-0 text-[18px] w-full">{`That's what the discovery call is for. We'll talk about what you're facing and whether coaching makes sense. No obligation.`}</p>
    </div>
  );
}

function Content77() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-center min-w-px relative" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[48px]" data-name="call">
        <div className="absolute inset-[11.85%_11.85%_11.88%_11.88%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36.61 36.61">
            <path d={svgPaths.p232e5400} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
          </svg>
        </div>
      </div>
      <ListItem8 />
    </div>
  );
}

function Row13() {
  return (
    <div className="content-stretch flex gap-[48px] items-start overflow-clip relative shrink-0 w-full" data-name="Row">
      <Content75 />
      <Content76 />
      <Content77 />
    </div>
  );
}

function Content71() {
  return (
    <div className="content-stretch flex flex-col gap-[64px] items-start relative shrink-0 w-full" data-name="Content">
      <Row12 />
      <Row13 />
    </div>
  );
}

function Content79() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-center relative shrink-0 text-[#080509] text-center w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[40px] tracking-[0.4px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Ready to talk?
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[20px] w-full">{`Let's start with a conversation about what you're working toward`}</p>
    </div>
  );
}

function Actions22() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Actions">
      <div className="content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[100px] shrink-0" data-name="Button">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Contact</p>
      </div>
    </div>
  );
}

function Content78() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-center max-w-[560px] relative shrink-0 w-full" data-name="Content">
      <Content79 />
      <Actions22 />
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-center max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <SectionTitle13 />
      <Content71 />
      <Content78 />
    </div>
  );
}

function Faq() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="FAQ / 14 /">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[64px] py-[112px] relative size-full">
          <Container15 />
        </div>
      </div>
    </div>
  );
}

function Content81() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-center relative shrink-0 text-[#080509] text-center w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[60px] tracking-[0.6px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Ready to unlock your potential?
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[20px] w-full">{`The first step is always a conversation. Let's talk about what's possible for you.`}</p>
    </div>
  );
}

function Actions23() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Actions">
      <div className="bg-[#1f6b5b] content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[100px] shrink-0" data-name="Button">
        <div aria-hidden className="absolute border border-[#1f6b5b] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[18px] text-white whitespace-nowrap">Book a session</p>
      </div>
      <div className="content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[100px] shrink-0" data-name="Button">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Learn more</p>
      </div>
    </div>
  );
}

function Content80() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center max-w-[768px] relative shrink-0 w-full" data-name="Content">
      <Content81 />
      <Actions23 />
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-center max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <Content80 />
      <div className="aspect-[1280/738] relative rounded-[16px] shrink-0 w-full" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgPlaceholderImage5} />
      </div>
    </div>
  );
}

function Cta() {
  return (
    <div className="bg-[#e8f0ee] relative shrink-0 w-full" data-name="CTA / 31 /">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[64px] py-[112px] relative size-full">
          <Container16 />
        </div>
      </div>
    </div>
  );
}

function TaglineWrapper17() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Tagline Wrapper">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Connect</p>
    </div>
  );
}

function Content82() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start relative shrink-0 text-[#080509] w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[60px] tracking-[0.6px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>{`Let's talk`}</p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[20px] w-full">Reach out to start your coaching journey</p>
    </div>
  );
}

function SectionTitle14() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[768px] relative shrink-0 w-full" data-name="Section Title">
      <TaglineWrapper17 />
      <Content82 />
    </div>
  );
}

function ContactInfo() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[#080509] w-full" data-name="Contact Info">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[26px] tracking-[0.26px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Email
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">Send me a message</p>
      <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] underline w-full">hello@deborahcoaching.com</p>
    </div>
  );
}

function Content84() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[32px]" data-name="mail">
        <div className="absolute inset-[16.02%_7.69%_16.04%_7.71%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.0733 21.74">
            <path d={svgPaths.p3a841000} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
          </svg>
        </div>
      </div>
      <ContactInfo />
    </div>
  );
}

function ContactInfo1() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[#080509] w-full" data-name="Contact Info">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[26px] tracking-[0.26px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Phone
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">Call to discuss your needs</p>
      <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] underline w-full">+1 (555) 123-4567</p>
    </div>
  );
}

function Content85() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[32px]" data-name="call">
        <div className="absolute inset-[11.85%_11.85%_11.88%_11.88%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.4067 24.4067">
            <path d={svgPaths.pbb6cb00} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
          </svg>
        </div>
      </div>
      <ContactInfo1 />
    </div>
  );
}

function Content87() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[#080509] w-full" data-name="Content">
      <p className="font-['Fraunces:SemiBold',sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[26px] tracking-[0.26px] w-full" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
        Office
      </p>
      <p className="font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[18px] w-full">123 Coaching Lane, Sydney NSW 2000 AU</p>
    </div>
  );
}

function Actions24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Actions">
      <div className="content-stretch flex gap-[8px] items-center justify-center relative rounded-[100px] shrink-0" data-name="Button">
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Get directions</p>
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="chevron_right">
          <div className="absolute inset-[25.72%_36.66%_25.88%_35.46%]" data-name="Vector">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.69159 11.6166">
              <path d={svgPaths.p36daa800} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactInfo2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Contact Info">
      <Content87 />
      <Actions24 />
    </div>
  );
}

function Content86() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[32px]" data-name="location_on">
        <div className="absolute inset-[7.69%_16.02%_9.89%_16.04%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.74 26.3747">
            <path d={svgPaths.p20301200} fill="var(--fill-0, #080509)" id="Vector" stroke="var(--stroke-0, #080509)" />
          </svg>
        </div>
      </div>
      <ContactInfo2 />
    </div>
  );
}

function Row14() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[40px] items-start max-w-[400px] min-w-px relative self-stretch" data-name="Row">
      <Content84 />
      <Content85 />
      <Content86 />
    </div>
  );
}

function Content83() {
  return (
    <div className="content-stretch flex gap-[80px] items-start relative shrink-0 w-full" data-name="Content">
      <Row14 />
      <div className="flex-[1_0_0] h-[516px] min-w-px relative rounded-[16px]" data-name="Placeholder Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgPlaceholderImage14} />
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-start max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <SectionTitle14 />
      <Content83 />
    </div>
  );
}

function Contact() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Contact / 13 /">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[64px] py-[112px] relative size-full">
          <Container17 />
        </div>
      </div>
    </div>
  );
}

function LogoWide1() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[36px] left-[calc(50%-0.33px)] top-1/2 w-[70px]" data-name="Logo-wide 1">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70 36">
        <g clipPath="url(#clip0_4_1233)" id="Logo-wide 1">
          <path d={svgPaths.p2a3a6680} fill="var(--fill-0, #080509)" id="Vector" />
          <path d={svgPaths.p611b180} fill="var(--fill-0, #080509)" id="Vector_2" />
          <path d={svgPaths.pf19e700} fill="var(--fill-0, #080509)" id="Vector_3" />
          <path d={svgPaths.p3342b000} fill="var(--fill-0, #080509)" id="Vector_4" />
          <path clipRule="evenodd" d={svgPaths.p16e9bf00} fill="var(--fill-0, #080509)" fillRule="evenodd" id="Vector_5" />
        </g>
        <defs>
          <clipPath id="clip0_4_1233">
            <rect fill="white" height="36" width="70" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Form() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="Form">
      <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-[1_0_0] items-center min-w-px py-[8px] relative" data-name="Text input">
        <div aria-hidden className="absolute border-[rgba(8,5,9,0.15)] border-b border-solid inset-[0_0_-1px_0] pointer-events-none" />
        <p className="[word-break:break-word] flex-[1_0_0] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] min-w-px relative text-[18px] text-[rgba(8,5,9,0.6)]">Your email</p>
      </div>
      <div className="content-stretch flex items-center justify-center px-[12px] py-[6px] relative rounded-[100px] shrink-0" data-name="Button">
        <div aria-hidden className="absolute border border-[rgba(8,5,9,0.15)] border-solid inset-[-1px] pointer-events-none rounded-[101px]" />
        <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] whitespace-nowrap">Subscribe</p>
      </div>
    </div>
  );
}

function Actions25() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Actions">
      <Form />
      <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[12px] w-full">By subscribing you agree to our Privacy Policy and consent to receive updates.</p>
    </div>
  );
}

function Newsletter() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[500px]" data-name="Newsletter">
      <div className="h-[36px] overflow-clip relative shrink-0 w-[84px]" data-name="Company Logo">
        <LogoWide1 />
      </div>
      <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] min-w-full relative shrink-0 text-[#080509] text-[18px] w-[min-content]">Get insights and coaching wisdom delivered to your inbox.</p>
      <Actions25 />
    </div>
  );
}

function Link4() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] min-w-px relative text-[#080509] text-[16px]">Book a session</p>
    </div>
  );
}

function Link5() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] min-w-px relative text-[#080509] text-[16px]">My approach</p>
    </div>
  );
}

function Link6() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] min-w-px relative text-[#080509] text-[16px]">Services</p>
    </div>
  );
}

function Link7() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] min-w-px relative text-[#080509] text-[16px]">Portfolio</p>
    </div>
  );
}

function Link8() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] min-w-px relative text-[#080509] text-[16px]">Resources</p>
    </div>
  );
}

function FooterLinks() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Footer Links">
      <Link4 />
      <Link5 />
      <Link6 />
      <Link7 />
      <Link8 />
    </div>
  );
}

function Column6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px overflow-clip relative" data-name="Column">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] w-full">Coaching</p>
      <FooterLinks />
    </div>
  );
}

function Link9() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] min-w-px relative text-[#080509] text-[16px]">Thought leadership</p>
    </div>
  );
}

function Link10() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] min-w-px relative text-[#080509] text-[16px]">Reading list</p>
    </div>
  );
}

function Link11() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] min-w-px relative text-[#080509] text-[16px]">Contact</p>
    </div>
  );
}

function Link12() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] min-w-px relative text-[#080509] text-[16px]">FAQ</p>
    </div>
  );
}

function Link13() {
  return (
    <div className="content-stretch flex items-start py-[8px] relative shrink-0 w-full" data-name="Link">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] min-w-px relative text-[#080509] text-[16px]">Testimonials</p>
    </div>
  );
}

function FooterLinks1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Footer Links">
      <Link9 />
      <Link10 />
      <Link11 />
      <Link12 />
      <Link13 />
    </div>
  );
}

function Column7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px overflow-clip relative" data-name="Column">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] w-full">About</p>
      <FooterLinks1 />
    </div>
  );
}

function Link14() {
  return (
    <div className="content-stretch flex gap-[12px] items-center py-[8px] relative shrink-0 w-full" data-name="Link">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Facebook">
        <div className="absolute inset-[9.34%_8.33%_7.32%_8.33%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <path d={svgPaths.p2c56c980} fill="var(--fill-0, #080509)" id="Vector" />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Facebook</p>
    </div>
  );
}

function Link15() {
  return (
    <div className="content-stretch flex gap-[12px] items-center py-[8px] relative shrink-0 w-full" data-name="Link">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Instagram">
        <div className="absolute inset-[13.51%_12.5%_11.49%_12.5%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
            <path clipRule="evenodd" d={svgPaths.p9b0b480} fill="var(--fill-0, #080509)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">Instagram</p>
    </div>
  );
}

function Link16() {
  return (
    <div className="content-stretch flex gap-[12px] items-center py-[8px] relative shrink-0 w-full" data-name="Link">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="X">
        <div className="absolute inset-[17.68%_12.5%_15.66%_12.5%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 16">
            <path d={svgPaths.pd265900} fill="var(--fill-0, #080509)" id="Vector" />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">X</p>
    </div>
  );
}

function Link17() {
  return (
    <div className="content-stretch flex gap-[12px] items-center py-[8px] relative shrink-0 w-full" data-name="Link">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="LinkedIn">
        <div className="absolute inset-[13.51%_12.5%_11.49%_12.5%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
            <path clipRule="evenodd" d={svgPaths.p56afe80} fill="var(--fill-0, #080509)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">LinkedIn</p>
    </div>
  );
}

function Link18() {
  return (
    <div className="content-stretch flex gap-[12px] items-center py-[8px] relative shrink-0 w-full" data-name="Link">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Youtube">
        <div className="absolute inset-[20.83%_8.33%_20.78%_8.27%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.0141 14.012">
            <path d={svgPaths.p1fcc3d80} fill="var(--fill-0, #080509)" id="Vector" />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Merriweather_Sans:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#080509] text-[16px] whitespace-nowrap">YouTube</p>
    </div>
  );
}

function SocialLinks() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Social Links">
      <Link14 />
      <Link15 />
      <Link16 />
      <Link17 />
      <Link18 />
    </div>
  );
}

function Column8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative" data-name="Column">
      <p className="[word-break:break-word] font-['Merriweather_Sans:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[#080509] text-[18px] w-full">Follow us</p>
      <SocialLinks />
    </div>
  );
}

function Links() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[40px] items-start min-w-px relative" data-name="Links">
      <Column6 />
      <Column7 />
      <Column8 />
    </div>
  );
}

function Content88() {
  return (
    <div className="content-stretch flex gap-[128px] h-[248px] items-start relative shrink-0 w-full" data-name="Content">
      <Newsletter />
      <Links />
    </div>
  );
}

function FooterLinks2() {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0" data-name="Footer Links">
      <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid relative shrink-0 underline">Privacy policy</p>
      <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid relative shrink-0 underline">Terms of service</p>
      <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid relative shrink-0 underline">Cookie settings</p>
    </div>
  );
}

function Row15() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Merriweather_Sans:Regular',sans-serif] font-normal items-start justify-between leading-[1.6] relative shrink-0 text-[#080509] text-[16px] w-full whitespace-nowrap" data-name="Row">
      <p className="relative shrink-0">© 2025 Deborah. All rights reserved.</p>
      <FooterLinks2 />
    </div>
  );
}

function Credits() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-name="Credits">
      <div className="h-0 relative shrink-0 w-full" data-name="Divider">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1280 1">
            <line id="Divider" stroke="var(--stroke-0, #080509)" strokeOpacity="0.15" x2="1280" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Row15 />
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col gap-[80px] items-start max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <Content88 />
      <Credits />
    </div>
  );
}

function Footer() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Footer / 1 /">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center px-[64px] py-[80px] relative size-full">
          <Container18 />
        </div>
      </div>
    </div>
  );
}

export default function HomeDesktop() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-name="Home • Desktop">
      <Header />
      <Navbar />
      <Layout5 />
      <Layout />
      <Layout1 />
      <Layout4 />
      <Layout2 />
      <Layout3 />
      <Stats1 />
      <Layout7 />
      <Portfolio />
      <Testimonial />
      <Layout6 />
      <Blog />
      <Blog1 />
      <Faq />
      <Cta />
      <Contact />
      <Footer />
    </div>
  );
}