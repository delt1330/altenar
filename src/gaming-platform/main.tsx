// Altenar Gaming Platform (AGP) product page: the copy from Notion «Altenar Gaming Platform» in the 10-block
// structure of the copy review (artifact «Altenar Gaming Platform Review», «Как предлагаю»): modularity first,
// then what the one platform gives, player value, payments, front end, reporting, cases, FAQ, Contact.
// Every section is a block from src/product/blocks.tsx, as on Mobile App:
//   modular platform        → Cards (four glass cards)
//   one platform            → Features (icon tiles: the five benefits)
//   player value            → Tools (scroll steps, a screen per point)
//   payments and compliance → Cards (three across)
//   front end               → Features (icon tiles: the capabilities)
//   reporting               → Local (a glass card with the list over a large picture)
// Pictures are labelled stand-ins until AGP art exists. The Fast Track figures stay out until the product
// team confirms them (review, note p14). FAQ is Home's; Contact, menu and footer are shared.
import React,{useLayoutEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {SiteNavbar,SiteFooter,SectionContact,SectionCases} from '../Design';
import {setupCases,node} from '../sections';
import {Hero,Tools,Cards,Features,Local,Faq} from '../product/blocks';
import {prepareNavbar,mountPageGlow,mountHeroBackdrop,mountScrollSteps,mountRisingCards,mountEntrances,mountBlockReveal} from '../product/kit';
import {softenBorders} from '../shared/border-opacity';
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
// SF Symbols rendered to PNG (public/shared/sf-symbols), as on Mobile App.
const SF=(name:string)=>`/shared/sf-symbols/${name}.png`;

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
    // Client cases as on Mobile App: one case, heading centred over the card.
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
    main.querySelectorAll<HTMLElement>('.tp-local .tp-disclosure-list').forEach(mountRisingCards);
    // The hero enters line by line; every block after it glides in whole as it scrolls into view.
    mountEntrances(hero);
    mountBlockReveal([...main.children,...main.parentElement!.children].filter((el):el is HTMLElement=>el instanceof HTMLElement&&el!==main&&el!==hero&&el.offsetHeight>0));
    mountMonoType();mountHeadingPeriods();mountCornerSmoothing();softenBorders();mountReview();
    document.fonts.ready.then(()=>{mountSplitButtons();mountContactDock();document.documentElement.classList.add('ready');});
  },[]);

  return <div className="d191 d0 d1 d66 d67 d6 d24 premium-page" data-name="main-page_desktop--premium">
    <div className="premium-foreground">
      <main className="tp-main" id="gaming-platform">
        {/* Headings end with a full stop, as on Mobile App. */}
        {/* 1. Hero: what AGP is, three points, one button */}
        <Hero
          eyebrow="ALTENAR GAMING PLATFORM"
          lead="The complete solution" accent="for your iGaming operation."
          body="One integrated platform brings together your entire iGaming operation. From sportsbook and casino to player management, payments and compliance, the Altenar Gaming Platform (AGP) connects all the technology you need to manage and grow your business."
          ctas={[{label:'Book an AGP demo',target:CONTACT,primary:true}]}
          art={'AGP back office\nillustration to come'}
          proof={[
            {icon:SF('square.stack.3d.up.fill'),text:'Modular architecture'},
            {icon:SF('sportscourt.fill'),text:'Unified sportsbook and casino'},
            {icon:SF('person.text.rectangle.fill'),text:'Connected player data'},
          ]}
        />

        {/* 2. Modular platform: the first question of an operator who already runs PAM, payments or a sportsbook */}
        <Cards
          id="modular-platform" eyebrow="MODULAR PLATFORM" lead="Technology aligned" accent="with your ambitions."
          body="Every operator has different commercial priorities, technology requirements and plans for expansion. AGP's modular architecture gives the platform the flexibility to be configured around these needs, rather than imposing a single operating model."
          note="From individual platform components to a comprehensive turnkey operation, Altenar brings together the technology and industry expertise needed to support operators at different stages of development."
          rows={[
            [{title:'For established operators.',body:'Integrate selected capabilities, consolidate existing systems or connect sportsbook and casino operations through a more unified architecture.'},
             {title:'For new brands.',body:'New brands can use the platform as the foundation for launching a complete iGaming operation.'}],
            [{span:2,title:'A unified sportsbook and casino ecosystem.',body:'AGP connects Altenar\'s proven sportsbook technology with a broad casino offering, allowing you to bring multiple gaming verticals together within one branded operation. Players can move between sports betting, slots, table games and live casino while operators retain a connected view of activity across their products.'},
             {title:'The Altenar advantage.',body:'Combine the platform with Altenar\'s sportsbook, native mobile app, retail betting solutions, trading and risk services and operational support to create a connected solution aligned with your business model.'}],
          ]}
        />

        {/* 3. One platform: the five benefits as tiles */}
        <Features
          id="one-platform" eyebrow="ONE PLATFORM" lead="All your tech" accent="perfectly in sync."
          body="AGP brings the essential components of an iGaming operation into one connected environment. From player accounts and payments to gaming content, CRM and reporting, your team can work from a shared operational foundation rather than managing multiple disconnected solutions."
          note="This provides a clearer view of the business and creates a consistent player journey to improve retention and engagement. Reduce the burden of managing fragmented technology and support business continuity."
          groups={[{label:'Benefits',items:[
            {icon:SF('dollarsign.circle.fill'),title:'Lower technology overheads',text:'Consolidate essential platform capabilities and reduce the complexity of managing multiple systems and suppliers.'},
            {icon:SF('gearshape.2.fill'),title:'Greater operational efficiency',text:'Connect workflows and information to reduce manual processes and administrative demands.'},
            {icon:SF('person.2.fill'),title:'More valuable player relationships',text:'Use connected player data to understand behaviour and coordinate engagement across products.'},
            {icon:SF('chart.bar.xaxis'),title:'Better commercial visibility',text:'Access a broader view of financial and operational performance to support more informed decisions.'},
            {icon:SF('arrow.up.right.circle.fill'),title:'A platform for expansion',text:'Add products, services and market-specific capabilities around technology designed to support the next stage of your growth journey.'},
          ]}]}
        />

        {/* 4. Player value: accounts, segments, CRM, controls — a screen per point */}
        <Tools
          id="player-value" eyebrow="PLAYER VALUE" lead="Unlock more value" accent="from every player."
          body="AGP's Player Account Management system brings player profiles, account activity and transactional information securely together, giving your business a connected view of player behaviour across sportsbook and casino."
          items={[
            {nav:'Player accounts',title:'Player accounts.',body:'Player registration and account management. Centralised player profiles and activity tracking. Real-money and bonus wallet management.',art:'Player accounts\nAGP screen to come'},
            {nav:'Segmentation and insights',title:'Segmentation and insights.',body:'Player segmentation and behavioural insights provide a stronger foundation for identifying valuable segments, understanding preferences and coordinating relevant engagement to increase long-term player value.',art:'Segmentation and insights\nAGP screen to come'},
            {nav:'CRM and promotions',title:'CRM and promotions.',body:'AGP connects player activity with CRM, bonus and promotional workflows. Use player information and behavioural triggers to improve the relevance of promotional activity and give teams greater control over marketing and affiliate expenditure. Integration with Fast Track CRM for multi-channel engagement.',art:'CRM and promotions\nAGP screen to come'},
            {nav:'Account controls',title:'Account controls.',body:'Transaction monitoring and account controls. Responsible gaming functionality.',art:'Account controls\nAGP screen to come'},
          ]}
        />

        {/* 5. Payments and compliance: three cards */}
        <Cards
          id="payments" eyebrow="PAYMENTS AND COMPLIANCE" lead="Make every transaction" accent="work smarter."
          body="AGP connects payment methods, KYC services and compliance tools within the wider platform, helping your team coordinate essential processes through an integrated environment."
          note="Support a payment experience shaped around local preferences, while connecting the verification and monitoring services required to operate across regulated markets."
          rows={[[
            {title:'Payments.',body:'Integration with established payment gateways and aggregators. Support for local and regional payment methods. Cryptocurrency payment integrations where permitted.'},
            {title:'KYC and verification.',body:'KYC and identity verification integrations.'},
            {title:'AML and fraud.',body:'AML screening and transaction monitoring. Fraud prevention and case management.'},
          ]]}
        />

        {/* 6. Front end: the capabilities as tiles */}
        <Features
          id="front-end" eyebrow="FRONT END" lead="A platform shaped" accent="around your brand."
          body="AGP includes an in-house front-end solution and content management system, giving you greater control over campaign execution and conversion opportunities without relying on development teams for every routine content change."
          groups={[{label:'Front end',items:[
            {icon:SF('rectangle.3.group.fill'),title:'Customisable front end and site structure'},
            {icon:SF('doc.richtext.fill'),title:'Centralised content management'},
            {icon:SF('line.3.horizontal'),title:'Menu and navigation controls'},
            {icon:SF('megaphone.fill'),title:'Promotional banners and campaign landing pages'},
            {icon:SF('newspaper.fill'),title:'Blog and editorial content management'},
            {icon:SF('character.bubble.fill'),title:'Multilingual content support'},
            {icon:SF('magnifyingglass'),title:'SEO settings and management'},
          ]}]}
        />

        {/* 7. Reporting: the list in a glass card over the reports screen */}
        <Local
          eyebrow="REPORTING" lead="More informed" accent="business decisions."
          body="AGP brings together financial, transactional, player and gaming data to provide a broader view of business performance."
          art={'AGP reports\nscreen to come'}
          cards={[{title:'Reporting includes',
            body:['Rather than relying on disconnected reporting environments, teams can access insights across different products, providers and player segments.'],
            list:['Player activity and account performance','Cashflow and transactions','Game and provider performance','Player wins and losses','Actual game RTP analysis','Affiliate performance','Operational and management reporting']}]}
        />
      </main>

      {/* 8. Client cases: Home's carousel, one case (an AGP case is still to come) */}
      <SectionCases className="d44 d0 d1 d66 d143 d67 d68 d69 d70 d6 d13 d71"/>

      {/* 9. FAQ: Home's section; answers come from the product team */}
      <Faq title="FAQ." items={[
        {q:'Can we migrate existing players and balances?',a:ANSWER},
        {q:'Which modules can we take on their own?',a:ANSWER},
        {q:'Who owns the player data?',a:ANSWER},
        {q:'Which markets and licences is AGP certified for?',a:ANSWER},
        {q:'How many casino games and providers are available?',a:ANSWER},
        {q:'How long does a launch or migration take?',a:ANSWER},
      ]}/>

      {/* 10. Contact: no closing block before it, as on Mobile App */}
      <div className="pp-after-faq"/>
      <SectionContact className="d44 d0 d1 d66 d67 d68 d69 d70 d6 d13 d71"/>
    </div>
    <SiteNavbar/>
    <SiteFooter/>
  </div>;
}

createRoot(document.getElementById('root')!).render(<Page/>);
