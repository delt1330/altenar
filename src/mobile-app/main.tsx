// Native Mobile App product page: the approved copy (Notion «ТЗ копирайтинг Mobile App»), trimmed of repeats,
// in the 8-block "For premium operators" structure from the copy review (brand → integration → player → launch).
// Copy marked `draft` is not approved yet; X stands for a figure still to come.
// Every section is a Sportsbook block from src/product/blocks.tsx, used as Sportsbook uses it:
//   brand                   → Features ("Features Overview": icon tiles)
//   how it joins the rest   → Local (cards over a large backdrop)
//   the player's side       → Tools ("The tools to engage players": an app screen per point)
//   launch and compliance   → Platform ("Technology": numbered rows beside a UI illustration)
// FAQ is Home's; Contact, menu and footer are shared.
import '../shared/font-trial';
import React,{useLayoutEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {SiteNavbar,SiteFooter,SectionContact,SectionCases} from '../Design';
import {setupCases,node} from '../sections';
import {Hero,Tools,Platform,Cards,Faq} from '../product/blocks';
import {prepareNavbar,mountPageGlow,mountHeroBackdrop,mountHeroLayers,mountScrollSteps,mountRisingCards,mountEntrances,mountBlockReveal,fitPhoneStage} from '../product/kit';
import {softenBorders} from '../shared/border-opacity';
import {setupSmoothScroll} from '../premium/smooth-scroll';
import {revealGroups,FOOTER_GROUP} from '../premium/block-reveal';
import {mountFooter} from '../shared/footer';
import {mountSplitButtons,prepareSplitButtons} from '../shared/split-button';
import {mountNavigation} from '../shared/navigation';
import {mountMonoType} from '../shared/mono-type';
import {mountHeadingPeriods} from '../shared/heading-periods';
import {mountCornerSmoothing} from '../shared/corner-smoothing';
import {mountContactDock} from '../shared/contact-dock';
import {mountReview} from '../review';
import {fitToolsStage} from '../shared/tools-stage';
import {mountSectionGlows} from '../shared/sportsbook-glows';
import '../shared/controls.css';
import '../shared/navigation.css';
import '../shared/typography.css';
import '../shared/responsive.css';
import '../shared/sportsbook-local-cards.css';
import '../shared/sportsbook-platform.css';
import '../shared/sportsbook-mobile.css';
import '../shared/cases.css';

const CONTACT='#contact-sales';
const ANSWER='Answer to come from the product team.';
// Material Symbols Rounded, filled (Apache 2.0): the set Sportsbook's Features Overview uses.
// SF Symbols rendered to PNG (public/shared/sf-symbols); assets from Figma, Product / Mobile App (public/mobile-app/figma).
const SF=(name:string)=>`/shared/sf-symbols/${name}.png`;
const FIGMA=(name:string)=>`/mobile-app/figma/${name}`;
const GAUGE=FIGMA('card-gauge.webp'); // Figma card picture (readiness gauge), the same in every card

function Page(){
  useLayoutEffect(()=>{
    const root=document.querySelector<HTMLElement>('.premium-page')!;
    const nav=root.querySelector<HTMLElement>('[data-name="navbar--sketch-a"]')!,footer=root.querySelector<HTMLElement>('[data-name="footer--window"]')!;
    const main=root.querySelector<HTMLElement>('.tp-main')!,hero=main.querySelector<HTMLElement>('.tp-hero')!;
    root.querySelector('.pp-after-faq')!.nextElementSibling!.id=CONTACT.slice(1);
    prepareNavbar(nav);
    mountFooter(footer);
    // Home's smooth wheel scroll; started before the page glow, which follows it.
    setupSmoothScroll();
    const background=mountPageGlow();
    mountHeroBackdrop(hero,background);
    mountSectionGlows({needShell:false});
    mountNavigation();

    // Buttons: Home's split button, Turnkey's hero look; the first of each row is the gradient primary.
    const go=(selector:string)=>document.querySelector(selector)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
    // Client cases as on Sportsbook: one case (data-cases-layout="single", cases.css), heading centred over the card.
    const cases=node('4011:41475')!;
    cases.dataset.casesLayout='single';
    cases.querySelectorAll('[data-name="case__shapes"]').forEach(el=>el.remove());
    const title=cases.querySelectorAll<HTMLElement>('[data-name="cases__heading"]>p')[1];
    title.innerHTML='Client <span class="premium-gradient" data-gradient-filled="true">cases.</span>';title.classList.add('premium-heading');
    setupCases({limit:1});
    cases.querySelectorAll('[data-name="cases__controls"],[data-name="pagination__dot"]').forEach(el=>el.remove());
    prepareSplitButtons(root);
    root.querySelectorAll<HTMLElement>('.pp-cta').forEach(slot=>{
      const button=slot.firstElementChild as HTMLElement;
      button.removeAttribute('id');button.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
      button.classList.add('tp-original-cta');if(slot.dataset.primary)button.classList.add('premium-primary');else button.dataset.splitVariant='light';
      button.setAttribute('role','button');button.tabIndex=0;
      const run=()=>go(slot.dataset.target!);
      button.addEventListener('click',run);
      button.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();run();}});
    });
    root.querySelector(CONTACT)?.querySelectorAll<HTMLElement>('[data-name="button-split__label"]').forEach(label=>label.parentElement!.classList.add('premium-primary'));
    nav.querySelectorAll<HTMLElement>('[data-name="navbar__cta"]').forEach(cta=>{cta.setAttribute('role','button');cta.tabIndex=0;cta.addEventListener('click',()=>go(CONTACT));});

    main.querySelectorAll<HTMLElement>('.rd-tools').forEach(mountScrollSteps);
    main.querySelectorAll<HTMLElement>('.rd-tools .rd-sticky').forEach(fitToolsStage);
    main.querySelectorAll<HTMLElement>('.rd-tools[data-art-fit="phone"]').forEach(fitPhoneStage);
    main.querySelectorAll<HTMLElement>('.tp-local .tp-disclosure-list').forEach(mountRisingCards);
    // The hero enters line by line; every block after it glides in whole as it scrolls into view.
    // The footer enters part by part as on Home.
    revealGroups([FOOTER_GROUP]);
    mountEntrances(hero);
    mountHeroLayers(hero);
    mountBlockReveal([...main.children,...main.parentElement!.children].filter((el):el is HTMLElement=>el instanceof HTMLElement&&el!==main&&el!==hero&&el.offsetHeight>0));
    // Test: Liquid Glass with ?glisse; the library loads only then.
    if(new URLSearchParams(location.search).has('glisse'))import('../shared/glisse').then(m=>m.whenGlassReady());
    mountMonoType();mountHeadingPeriods();mountCornerSmoothing();softenBorders();mountReview();
    document.fonts.ready.then(()=>{mountSplitButtons();mountContactDock();document.documentElement.classList.add('ready');});
  },[]);

  return <div className="d191 d0 d1 d66 d67 d6 d24 premium-page" data-name="main-page_desktop--premium">
    <div className="premium-foreground">
      <main className="tp-main" id="mobile-app">
        {/* Figma: ALTENAR.COM · Redesign › Product / Mobile App (8827:26739). Headings end with a full stop. */}
        {/* 1. Hero */}
        <Hero
          eyebrow="NATIVE MOBILE APP FOR iOS AND ANDROID"
          lead="The sportsbook experience" accent="players never close."
          body="Combining the performance of a native mobile app with the capabilities of a premium sportsbook platform ensures your brand can always be at hand when bettors decide to engage."
          ctas={[{label:'Request a demo',target:CONTACT,primary:true}]}
          art={FIGMA('phones-hero.webp')} artLayers={[FIGMA('phones-hero-back.webp'),FIGMA('phones-hero-front.webp')]} artFit="phone"
          proof={[
            {icon:SF('paintpalette.fill'),text:'Fully branded interface'},
            {icon:SF('slider.horizontal.3'),text:'Configurable sportsbook content'},
            {icon:SF('person.crop.circle.fill'),text:'Player account access'},
          ]}
        />

        {/* 2. Your brand: Technology card, an SF Symbol per row, the site editor beside it */}
        <Platform
          id="brand" eyebrow="YOUR BRAND" lead="Bring your brand" accent="to life on mobile."
          body="Your mobile application should give players another reason to recognise and choose your sportsbook. Customisation capabilities allow the app to be shaped around your brand identity, target audience and regional priorities."
          note="Adapt layouts, visual styling, content placement and promotional elements to create a recognisable experience that reflects your wider positioning."
          steps={[
            {icon:SF('paintbrush.pointed.fill'),title:'Brand-specific design and visual styling.',body:'Colours, fonts and visual style follow your brand guidelines on every screen.',art:FIGMA('brand-editor.webp')},
            {icon:SF('rectangle.3.group.fill'),title:'Customisable layouts and content priorities.',body:'Decide which sports, events and promotions players see first on each screen.',art:FIGMA('brand-editor.webp')},
            {icon:SF('sportscourt.fill'),title:'Market-relevant sportsbook configuration.',body:'Sports, markets and bet types set up for each region you operate in.',art:FIGMA('brand-editor.webp')},
            {icon:SF('character.bubble.fill'),title:'Multilingual content.',body:'The interface and sportsbook content in the languages of your markets.',art:FIGMA('brand-editor.webp')},
          ]}
        />

        {/* 3. Integration: three cards */}
        <Cards
          id="integration" eyebrow="INTEGRATION" lead="Seamlessly integrated" accent="across your entire operation."
          body="Get more commercial value from your existing technology through a mobile app that works with your wider sportsbook and gaming infrastructure."
          rows={[[
            {title:'Flexible API connections.',body:'Flexible API connections allow the application to integrate with existing PAM, sportsbook, casino and payment providers, helping operators maintain consistency across player accounts and digital channels.',art:GAUGE},
            {title:'Standalone or with the full platform.',body:'The app can operate as a focused mobile product or as part of a broader Altenar sportsbook deployment.',art:GAUGE},
            {title:'One player journey across retail, mobile, and web.',body:'Mobile should strengthen your wider sportsbook operation, not operate as a separate channel. Shared player account and back-office infrastructure helps maintain continuity between channels, while centralised operational control supports a more coordinated approach to managing your sportsbook.',art:GAUGE},
          ]]}
        />

        {/* 4. Player experience: the phone in the middle, points on the left, copy on the right */}
        <Tools
          id="player-experience" eyebrow="PLAYER EXPERIENCE" lead="The power" accent="of a premium sportsbook." artFit="phone"
          items={[
            {nav:'Mobile optimised',title:'Mobile optimised to captivate every player session.',
              body:'Increasing GGR from mobile betting means delivering a fast and frictionless user experience every time a player chooses to bet. The Altenar app delivers a responsive, intuitive experience that makes it easier for players to discover events, explore markets and place their selections.',
              art:FIGMA('phone-player.webp')},
            {nav:'Pre-match and live',title:'Pre-match and live betting.',
              body:'From pre-match markets to live betting, bet placement and account management, players can access the features they need without switching between channels. Operators can also prioritise content, markets and features according to local preferences and commercial objectives.',
              art:FIGMA('phone-player.webp')},
            {nav:'Real-time engagement',title:'Turn real-time engagement into repeat activity.',
              body:'Targeted push notifications can highlight relevant sporting events, live betting opportunities, personalised content and promotional campaigns, reducing reliance on players independently returning to your website.',
              art:FIGMA('phone-player.webp')},
          ]}
        />

        {/* 5. Launch and compliance: 2 + 1, then 3 across */}
        <Cards
          id="launch" eyebrow="LAUNCH AND COMPLIANCE" lead="Proven tech" accent="ready to launch."
          body="Launching a native application involves more than developing the product. Operators also need to navigate distribution requirements, application updates and ongoing maintenance."
          rows={[
            [{span:2,title:'Secure by design.',body:'Keeping player accounts secure while delivering a smooth experience helps your brand build trust and improve retention. Altenar\'s native mobile app supports convenient methods for authentication, including passcodes, fingerprint recognition and Face ID.',art:GAUGE},
             {title:'Licensed markets.',body:'Geo-restriction capabilities can also be incorporated to support the requirements of different licensed markets, ensuring your app is ready for future brand expansion. Responsible gaming information for each market.',art:GAUGE}],
            [{title:'App Store and Google Play.',body:'Altenar supports the technical and product requirements involved in preparing sportsbook applications for distribution through Apple\'s App Store and Google Play, with frameworks designed around regulated betting environments.',art:GAUGE},
             {title:'Updates.',body:'Version notifications help keep players informed when updates are available, supporting access to the latest application features and improvements.',art:GAUGE},
             {title:'Integration and launch.',body:'Altenar\'s product and technical teams support integration, configuration and launch around your existing infrastructure.',art:GAUGE}],
          ]}
        />
      </main>

      {/* 6. Client cases: Home's carousel, one case */}
      <SectionCases className="d44 d0 d1 d66 d143 d67 d68 d69 d70 d6 d13 d71"/>

      {/* 7. FAQ: Home's section */}
      <Faq title="FAQ." items={[
        {q:'Whose developer account is the app published under?',a:ANSWER},
        {q:'Who decides when updates are released?',a:ANSWER},
        {q:'Who owns the player data?',a:ANSWER},
        {q:'Can we add our own features?',a:ANSWER},
        {q:'What availability and peak load does the app handle?',a:ANSWER},
        {q:'Which push and CRM tools does it work with?',a:ANSWER},
      ]}/>

      {/* 8. Contact (Figma: no closing block before it) */}
      <div className="pp-after-faq"/>
      <SectionContact className="d44 d0 d1 d66 d67 d68 d69 d70 d6 d13 d71"/>
    </div>
    <SiteNavbar/>
    <SiteFooter/>
  </div>;
}

createRoot(document.getElementById('root')!).render(<Page/>);
