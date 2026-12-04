// Native Mobile App product page: the approved copy (Notion «ТЗ копирайтинг Mobile App»), trimmed of repeats,
// in the 8-block "For premium operators" structure from the copy review (brand → integration → player → launch).
// Copy marked `draft` is not approved yet; X stands for a figure still to come.
// Every section is a Sportsbook block from src/product/blocks.tsx, used as Sportsbook uses it:
//   brand                   → Features ("Features Overview": icon tiles)
//   how it joins the rest   → Local (cards over a large backdrop)
//   the player's side       → Tools ("The tools to engage players": an app screen per point)
//   launch and compliance   → Platform ("Technology": numbered rows beside a UI illustration)
// FAQ is Home's; Contact, menu and footer are shared.
import React,{useLayoutEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {SiteNavbar,SiteFooter,SectionContact,SectionCases} from '../Design';
import {setupCases,node} from '../sections';
import {Hero,Tools,Platform,Features,Local,Faq,Closing} from '../product/blocks';
import {prepareNavbar,mountPageGlow,mountHeroBackdrop,mountScrollSteps,mountRisingCards,mountEntrances} from '../product/kit';
import {softenBorders} from '../shared/border-opacity';
import {mountFooter} from '../shared/footer';
import {mountSplitButtons,prepareSplitButtons} from '../shared/split-button';
import {mountNavigation} from '../shared/navigation';
import {mountMonoType} from '../shared/mono-type';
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
const ICON=(name:string)=>`/mobile-app/icons/${name}.png`;
// Material Symbols Rounded, filled (Apache 2.0): the set Sportsbook's Features Overview uses.
const SYMBOL=(name:string)=>`/mobile-app/icons/${name}.svg`;

function Page(){
  useLayoutEffect(()=>{
    const root=document.querySelector<HTMLElement>('.premium-page')!;
    const nav=root.querySelector<HTMLElement>('[data-name="navbar--sketch-a"]')!,footer=root.querySelector<HTMLElement>('[data-name="footer--window"]')!;
    const main=root.querySelector<HTMLElement>('.tp-main')!,hero=main.querySelector<HTMLElement>('.tp-hero')!;
    root.querySelector('.pp-after-faq')!.nextElementSibling!.id=CONTACT.slice(1);
    prepareNavbar(nav);
    mountFooter(footer);
    const background=mountPageGlow();
    mountHeroBackdrop(hero,background);
    mountSectionGlows();
    mountNavigation();

    // Buttons: Home's split button, Turnkey's hero look; the first of each row is the gradient primary.
    const go=(selector:string)=>document.querySelector(selector)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
    // Client cases as on Sportsbook: one case (data-cases-layout="single", cases.css), heading centred over the card.
    const cases=node('4011:41475')!;
    cases.dataset.casesLayout='single';
    cases.querySelectorAll('[data-name="case__shapes"]').forEach(el=>el.remove());
    const title=cases.querySelectorAll<HTMLElement>('[data-name="cases__heading"]>p')[1];
    title.innerHTML='Client <span class="premium-gradient" data-gradient-filled="true">cases</span>';title.classList.add('premium-heading');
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
    main.querySelectorAll<HTMLElement>('.tp-local .tp-disclosure-list').forEach(mountRisingCards);
    mountEntrances(root);
    mountMonoType();mountCornerSmoothing();softenBorders();mountReview();
    document.fonts.ready.then(()=>{mountSplitButtons();mountContactDock();document.documentElement.classList.add('ready');});
  },[]);

  return <div className="d191 d0 d1 d66 d67 d6 d24 premium-page" data-name="main-page_desktop--premium">
    <div className="premium-foreground">
      <main className="tp-main" id="mobile-app">
        {/* 1. Hero: positioning and the operator's control; the strip names what a premium operator buys */}
        <Hero
          eyebrow="NATIVE MOBILE APP"
          lead="The sportsbook experience" accent="players never close"
          body="Combining the performance of a native mobile app with the capabilities of a premium sportsbook platform ensures your brand can always be at hand when bettors decide to engage. Developed for both Android and iOS, the app provides operators with greater control over the mobile betting journey, from content discovery and bet placement to personalised communications and ongoing engagement."
          ctas={[{label:'Book a product demo',target:CONTACT,primary:true}]}
          art={'Hero illustration\nPhones with the branded sportsbook app'}
          proof={[
            {icon:ICON('apps.iphone'),text:'Native applications for iOS and Android'},
            {icon:ICON('paintbrush.pointed.fill'),text:'Fully branded interface'},
            {icon:ICON('slider.horizontal.3'),text:'Configurable sportsbook content'},
            {icon:ICON('point.3.filled.connected.trianglepath.dotted'),text:'Integration with existing PAM, casino and payment providers'},
          ]}
        />

        {/* 2. Your brand: is this my app or a vendor template? */}
        <Features
          eyebrow="YOUR BRAND" lead="Bring your brand" accent="to life on mobile"
          body="Your mobile application should give players another reason to recognise and choose your sportsbook. Customisation capabilities allow the app to be shaped around your brand identity, target audience and regional priorities. Adapt layouts, visual styling, content placement and promotional elements to create a recognisable experience that reflects your wider positioning."
          itemsDraft groups={[{label:'Your brand',items:[
            {icon:SYMBOL('palette'),title:'Brand-specific design and visual styling',text:'Colours, fonts and visual style follow your brand guidelines on every screen.'},
            {icon:SYMBOL('dashboard_customize'),title:'Customisable layouts and content priorities',text:'Decide which sports, events and promotions players see first on each screen.'},
            {icon:SYMBOL('sports_soccer'),title:'Market-relevant sportsbook configuration',text:'Sports, markets and bet types set up for each region you operate in.'},
            {icon:SYMBOL('translate'),title:'Multilingual content',text:'The interface and sportsbook content in the languages of your markets.'},
          ]}]}
        />

        {/* 3. Integration: does it fit the operator's own systems? */}
        <Local
          eyebrow="INTEGRATION" lead="Seamlessly integrated" accent="across your entire operation"
          body="Get more commercial value from your existing technology through a mobile app that works with your wider sportsbook and gaming infrastructure."
          art={'Backdrop illustration\nThe app joined to PAM, sportsbook,\ncasino, payments, web and retail'}
          cards={[
            {title:'Flexible API connections',body:['Flexible API connections allow the application to integrate with existing PAM, sportsbook, casino and payment providers, helping operators maintain consistency across player accounts and digital channels.']},
            {title:'One player journey across retail, mobile, and web',body:['Mobile should strengthen your wider sportsbook operation, not operate as a separate channel. Shared player account and back-office infrastructure helps maintain continuity between channels, while centralised operational control supports a more coordinated approach to managing your sportsbook.','For operators pursuing an omnichannel strategy, the native app becomes an important part of a connected operation, helping create more opportunities to engage players and increasing the lifetime value of your bettors.']},
            // Card title is a draft; the sentence is approved.
            {title:'Standalone or with the full platform',body:['The app can operate as a focused mobile product or as part of a broader Altenar sportsbook deployment.']},
          ]}
        />

        {/* 4. Player experience: one block, opened by the GGR argument; a visual of the app per point */}
        <Tools
          id="player-experience" eyebrow="PLAYER EXPERIENCE" lead="The power of" accent="a premium sportsbook"
          items={[
            {nav:'Mobile optimised',title:'Mobile optimised to captivate every player session',
              body:'Increasing GGR from mobile betting means delivering a fast and frictionless user experience every time a player chooses to bet. The Altenar app delivers a responsive, intuitive experience that makes it easier for players to discover events, explore markets and place their selections.',
              art:'Illustration\nApp screen: navigation and events'},
            {nav:'Pre-match and live',title:'Pre-match and live betting',
              body:'From pre-match markets to live betting, bet placement and account management, players can access the features they need without switching between channels. Operators can also prioritise content, markets and features according to local preferences and commercial objectives.',
              art:'Illustration\nApp screen: live betting and bet slip'},
            {nav:'Real-time engagement',title:'Turn real-time engagement into repeat activity',
              body:'Targeted push notifications can highlight relevant sporting events, live betting opportunities, personalised content and promotional campaigns, reducing reliance on players independently returning to your website.',
              art:'Illustration\nPush notifications over the app screen'},
          ]}
        />

        {/* 5. Launch and compliance: security, licences, stores, updates, launch support */}
        <Platform
          id="launch" eyebrow="LAUNCH AND COMPLIANCE" lead="Proven tech" accent="ready to launch"
          body="Launching a native application involves more than developing the product. Operators also need to navigate distribution requirements, application updates and ongoing maintenance."
          steps={[
            {title:'Secure by design',body:'Keeping player accounts secure while delivering a smooth experience helps your brand build trust and improve retention. Altenar\'s native mobile app supports convenient methods for authentication, including passcodes, fingerprint recognition and Face ID.',art:'UI illustration\nSign-in: Face ID, fingerprint, passcode'},
            // Step title is a draft; the geo-restriction sentence is approved.
            {title:'Licensed markets',body:'Geo-restriction capabilities can also be incorporated to support the requirements of different licensed markets, ensuring your app is ready for future brand expansion. Responsible gaming information for each market.',art:'UI illustration\nGeo-restriction and responsible gaming settings'},
            {title:'App Store and Google Play',body:'Altenar supports the technical and product requirements involved in preparing sportsbook applications for distribution through Apple\'s App Store and Google Play, with frameworks designed around regulated betting environments.',art:'UI illustration\nApp Store and Google Play review status'},
            {title:'Updates',body:'Version notifications help keep players informed when updates are available, supporting access to the latest application features and improvements.',art:'UI illustration\nUpdate prompt in the app'},
            {title:'Integration and launch',body:'Altenar\'s product and technical teams support integration, configuration and launch around your existing infrastructure.',art:'UI illustration\nBrand and market settings'},
          ]}
        />

      </main>

      {/* 6. Clients: Home's Client cases (markup in Design.tsx, carousel in sections.ts), own heading */}
      <SectionCases className="d44 d0 d1 d66 d143 d67 d68 d69 d70 d6 d13 d71"/>

      {/* 7. FAQ: Home's section */}
      <Faq title="FAQ" items={[
        {q:'Whose developer account is the app published under?',a:ANSWER},
        {q:'Who decides when updates are released?',a:ANSWER},
        {q:'Who owns the player data?',a:ANSWER},
        {q:'Can we add our own features?',a:ANSWER},
        {q:'What availability and peak load does the app handle?',a:ANSWER},
        {q:'Which push and CRM tools does it work with?',a:ANSWER},
      ]}/>

      {/* 8. Final call to action, then the shared Contact */}
      <div className="tp-main pp-after-faq">
        <Closing eyebrow="NATIVE MOBILE APP" lead="Mobile sports betting" accent="maximised"
          body="A fully branded native application backed by Altenar's premium sportsbook technology creates a smoother user journey and gives players more reasons to return. Make the most of every interaction to strengthen repeat usage, support player retention and maximise the commercial value of your mobile channel."
          ctas={[{label:'Book a product demo',target:CONTACT,primary:true}]}/>
      </div>
      <SectionContact className="d44 d0 d1 d66 d67 d68 d69 d70 d6 d13 d71"/>
    </div>
    <SiteNavbar/>
    <SiteFooter/>
  </div>;
}

createRoot(document.getElementById('root')!).render(<Page/>);
