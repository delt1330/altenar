// Native Mobile App product page. Copy is the approved text from Notion
// («ТЗ копирайтинг Mobile App»), unchanged; only its grouping is ours.
// Group headings marked `draft` are not in the approved text yet.
import React,{useLayoutEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {SiteNavbar,SiteFooter,SectionContact} from '../Design';
import {Hero,Statement,Steps,CardRows,BackdropCards,Split,Closing,Gradient} from '../product/blocks';
import {Cinematic,Gallery,Tabs} from './apple';
import {HyChapter,HyPlatform} from './hybrid';
import {TqSplit,TqCards} from './torque';
import {Journey} from './journey';
import {Panels} from './panels';
import {Chapters,Intro,type Chapter,type IconName} from './chapters';
import {LAYOUT,LayoutSwitch,Flow,Story,restoreScroll,type FlowItem} from './layouts';
import {prepareNavbar,mountPageGlow,mountHeroBackdrop,mountScrollSteps,mountRisingCards,mountEntrances} from '../product/kit';
import {softenBorders} from '../shared/border-opacity';
import {mountFooter} from '../shared/footer';
import {mountSplitButtons,prepareSplitButtons} from '../shared/split-button';
import {mountNavigation} from '../shared/navigation';
import {mountMonoType} from '../shared/mono-type';
import {mountCornerSmoothing} from '../shared/corner-smoothing';
import {mountContactDock} from '../shared/contact-dock';
import {mountReview} from '../review';
import '../shared/controls.css';
import '../shared/navigation.css';
import '../shared/typography.css';
import '../shared/responsive.css';
import '../shared/sportsbook-local-cards.css';
import '../shared/sportsbook-platform.css';

const CONTACT='#contact-sales',STEPS='#player-experience';

const STATEMENT=[
          'Developed for both Android and iOS, the app provides operators with greater control over the mobile betting journey, from content discovery and bet placement to personalised communications and ongoing engagement.',
          'With a fully-branded interface, configurable sportsbook content and proven reliability, the app helps put mobile traffic at the heart of your growth strategy.',
];
const STEP_ITEMS=[
            {nav:'Mobile optimised',art:'Illustration, no tile\nApp screen: navigation and events',
              title:'Mobile optimised to captivate every player session',
              body:[
                'Increasing GGR from mobile betting means delivering a fast and frictionless user experience every time a player chooses to bet.',
                'The Altenar app delivers a responsive, intuitive experience that makes it easier for players to discover events, explore markets and place their selections. Quick navigation and mobile-optimised functionality help ensure a smooth betting journey, supporting repeat usage and sustained engagement.',
              ],
              list:['Native applications for iOS and Android','Fast, responsive sportsbook navigation','Pre-match and live betting','Player account access']},
            {nav:'Premium sportsbook',art:'Illustration, no tile\nApp screen: live betting and betslip',
              title:'The power of a premium sportsbook',
              body:[
                'This high-performance app gives players direct access to the full capabilities of a premium sportsbook whenever needed.',
                'From pre-match markets to live betting, bet placement and account management, players can access the features they need without switching between channels. Operators can also prioritise content, markets and features according to local preferences and commercial objectives.',
                'By bringing the sportsbook into a dedicated mobile environment, you can deliver a more consistent experience, make the biggest betting opportunities easier to access and give players more reasons to return.',
              ]},
            {nav:'Real-time engagement',art:'Illustration, no tile\nPush notifications over the app screen',
              title:'Turn real-time engagement into repeat activity',
              body:[
                'A native application keeps you in touch with your players, allowing for an ongoing relationship which creates more opportunities to bring them back to the sportsbook.',
                'Targeted push notifications can highlight relevant sporting events, live betting opportunities, personalised content and promotional campaigns. That allows you to reduce acquisition costs and reduce reliance on players independently returning to your website',
                'Use push notifications to support:',
              ],
              list:['Upcoming and live events','Relevant markets and betting opportunities','Personalised sportsbook content','Promotional campaigns and offers','Important account information','Product and application updates']},
];
const ROW_ITEMS=[
            {tile:'UI tile\nBrand settings panel: colours, layout, languages',
              title:'Bring your brand to life on mobile',
              body:[
                'Your mobile application should give players another reason to recognise and choose your sportsbook.',
                'Customisation capabilities allow the app to be shaped around your brand identity, target audience and regional priorities. Adapt layouts, visual styling, content placement and promotional elements to create a recognisable experience that reflects your wider positioning.',
              ],
              list:['Brand-specific design and visual styling','Customisable layouts and content priorities','Market-relevant sportsbook configuration','Multilingual content','Responsible gaming information','Integration with existing casino and payment products']},
            {tile:'UI tile\nSign-in screen: Face ID, fingerprint, passcode',
              title:'Secure by design',
              body:[
                'Keeping player accounts secure while delivering a smooth experience helps your brand build trust and improve retention.',
                'Altenar’s native mobile app supports convenient methods for authentication, including passcodes, fingerprint recognition and Face ID. Integration with existing PAM, payment and account systems helps maintain a consistent experience across your wider operation.',
                'Geo-restriction capabilities can also be incorporated to support the requirements of different licensed markets, ensuring your app is ready for future brand expansion.',
              ]},
];
const CARD_ITEMS=[
            {title:'Proven tech ready to launch',body:[
              'Launching a native application involves more than developing the product. Operators also need to navigate distribution requirements, application updates and ongoing maintenance.',
              'Altenar supports the technical and product requirements involved in preparing sportsbook applications for distribution through Apple\'s App Store and Google Play, with frameworks designed around regulated betting environments.',
              'Version notifications help keep players informed when updates are available, supporting access to the latest application features and improvements.',
            ]},
            {title:'Seamlessly integrated across your entire operation',body:[
              'Get more commercial value from your existing technology through a mobile app that works with your wider sportsbook and gaming infrastructure.',
              'Flexible API connections allow the application to integrate with existing PAM, sportsbook, casino and payment providers, helping operators maintain consistency across player accounts and digital channels.',
              'Altenar\'s product and technical teams support integration, configuration and launch around your existing infrastructure. The app can operate as a focused mobile product or as part of a broader Altenar sportsbook deployment.',
            ]},
];
const SPLIT_BODY=[
            'Mobile should strengthen your wider sportsbook operation, not operate as a separate channel.',
            'Combine Altenar\'s native mobile app with web sportsbook and retail solutions to connect player experiences across different touchpoints. Shared player account and back-office infrastructure helps maintain continuity between channels, while centralised operational control supports a more coordinated approach to managing your sportsbook.',
            'For operators pursuing an omnichannel strategy, the native app becomes an important part of a connected operation, helping create more opportunities to engage players and increasing the lifetime value of your bettors.',
];
const SPLIT_ART='Illustration, no tile\nRetail, mobile and web joined in one player journey';
// Layouts 2–4 show every item as its own row, so the two launch cards get a stand-in each.
const CARD_ART=['Illustration, no tile\nApp Store and Google Play release','Illustration, no tile\nConnections: PAM, sportsbook, casino, payments'];
const FLOW:FlowItem[]=[
  ...STEP_ITEMS.map(({title,body,list,art})=>({key:title,title,body,list,art})),
  ...ROW_ITEMS.map(({title,body,list,tile})=>({key:title,title,body,list,tile})),
  ...CARD_ITEMS.map(({title,body},i)=>({key:title,title,body,art:CARD_ART[i]})),
  {key:'omnichannel',title:<>One player journey<br/><Gradient>across retail, mobile, and web</Gradient></>,body:SPLIT_BODY,art:SPLIT_ART},
];

// Layout 6: every item becomes a chapter — paragraph one is the lead, the rest goes into tiles.
const [S0,S1,S2]=STEP_ITEMS,[R0,R1]=ROW_ITEMS,[C0,C1]=CARD_ITEMS;
const icons=(names:IconName[],labels:string[],caption?:string)=>({icons:names,labels,caption});
const CHAPTERS:Chapter[]=[
  {key:'s0',title:S0.title,lead:S0.body[0],tiles:[
    {span:7,rows:2,art:'Illustration, no tile\nPhone: navigation and events'},
    {span:5,text:S0.body[1]},
    {span:5,...icons(['phone','bolt','live','user'],S0.list!)}]},
  {key:'s1',title:S1.title,lead:S1.body[0],tiles:[
    {span:12,tile:true,art:'UI tile\nApp screen: live betting and betslip'},
    {span:6,text:S1.body[1]},{span:6,text:S1.body[2]}]},
  {key:'s2',title:S2.title,lead:S2.body[0],tiles:[
    {span:5,icon:'bell',text:S2.body[1]},
    {span:7,tile:true,art:'UI tile\nPush notifications over the app screen'},
    {span:12,...icons(['calendar','chart','star','tag','info','refresh'],S2.list!,S2.body[2])}]},
  {key:'r0',title:R0.title,lead:R0.body[0],tiles:[
    {span:7,tile:true,art:'UI tile\nBrand settings panel: colours, layout, languages'},
    {span:5,text:R0.body[1]},
    {span:12,...icons(['drop','layout','sliders','globe','shield','link'],R0.list!)}]},
  {key:'r1',title:R1.title,lead:R1.body[0],tiles:[
    {span:4,icon:'lock',text:R1.body[1]},
    {span:4,tile:true,art:'UI tile\nSign-in screen: Face ID, fingerprint, passcode'},
    {span:4,icon:'pin',text:R1.body[2]}]},
  {key:'c0',title:C0.title,lead:C0.body[0],tiles:[{span:6,icon:'store',text:C0.body[1]},{span:6,icon:'refresh',text:C0.body[2]}]},
  {key:'c1',title:C1.title,lead:C1.body[0],tiles:[{span:6,icon:'code',text:C1.body[1]},{span:6,icon:'users',text:C1.body[2]}]},
  {key:'omni',title:FLOW[7].title,lead:SPLIT_BODY[0],tiles:[
    {span:12,art:SPLIT_ART},
    {span:6,text:SPLIT_BODY[1]},{span:6,text:SPLIT_BODY[2]}]},
];

const PLAIN:FlowItem[]=[...FLOW.slice(0,7),{...FLOW[7],title:'One player journey across retail, mobile, and web'}];

function Page(){
  useLayoutEffect(()=>{
    const root=document.querySelector<HTMLElement>('.premium-page')!;
    const nav=root.querySelector<HTMLElement>('[data-name="navbar--sketch-a"]')!,footer=root.querySelector<HTMLElement>('[data-name="footer--window"]')!;
    const main=root.querySelector<HTMLElement>('.tp-main')!,hero=main.querySelector<HTMLElement>('.tp-hero')!;
    main.nextElementSibling!.id=CONTACT.slice(1);
    prepareNavbar(nav);
    mountFooter(footer);
    const background=mountPageGlow();
    mountHeroBackdrop(hero,background);
    mountNavigation();

    // Buttons: Home's split button, Turnkey's hero look; the first of each row is the gradient primary.
    const go=(selector:string)=>document.querySelector(selector)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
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
    main.querySelectorAll<HTMLElement>('.pp-backdrop .tp-disclosure-list').forEach(mountRisingCards);
    mountEntrances(main);
    mountMonoType();mountCornerSmoothing();softenBorders();mountReview();
    document.fonts.ready.then(()=>{mountSplitButtons();mountContactDock();document.documentElement.classList.add('ready');restoreScroll();});
  },[]);

  return <div className="d191 d0 d1 d66 d67 d6 d24 premium-page" data-name="main-page_desktop--premium">
    <div className="premium-foreground">
      <main className="tp-main" id="mobile-app">
        <Hero
          eyebrow="NATIVE MOBILE APP"
          lead="The sportsbook experience" accent="players never close"
          body="Combining the performance of a native mobile app with the capabilities of a premium sportsbook platform ensures your brand can always be at hand when bettors decide to engage."
          ctas={[{label:'Book a demo',target:CONTACT,primary:true}]}
          art={'Hero illustration, no tile\nPhones with the sportsbook interface'}
        />
        {LAYOUT>=6?<Intro text={STATEMENT}/>:<Statement text={STATEMENT}/>}
        {LAYOUT<2?<>
          <Steps
            id="player-experience" draft
            eyebrow="PLAYER EXPERIENCE" lead="Built for every" accent="betting moment"
            items={STEP_ITEMS}
          />
          <CardRows draft eyebrow="YOUR BRAND" lead="Recognisable, secure," accent="yours" rows={ROW_ITEMS}/>
          <BackdropCards
            draft eyebrow="LAUNCH AND INTEGRATION" lead="Ready to launch," accent="built to connect"
            art={'Backdrop illustration, no tile\nConnections: App Store, Google Play, PAM, casino, payments'}
            cards={CARD_ITEMS}
          />
          <Split eyebrow="OMNICHANNEL" lead="One player journey" accent="across retail, mobile, and web" body={SPLIT_BODY} art={SPLIT_ART}/>
        </>:LAYOUT===5?<Story id="player-experience" phone={FLOW.slice(0,5)}
          system={[...FLOW.slice(5,7),{...FLOW[7],title:'One player journey across retail, mobile, and web'}]}
          systemArt={'Illustration, no tile\nThe app at the centre: App Store, Google Play, PAM, casino, payments, retail, web'}/>
        :LAYOUT===6?<Chapters id="player-experience" items={CHAPTERS}/>
        :LAYOUT===10?<div id="player-experience">
          <HyChapter item={FLOW[0]} icons={['iphone','bolt','dot.radiowaves.left.and.right','person.crop.circle']}/>
          <HyChapter item={FLOW[1]} index={1}/>
          <HyChapter item={FLOW[2]} icons={['calendar','chart.bar','sparkles','tag','info.circle','arrow.triangle.2.circlepath']}/>
          <HyChapter item={FLOW[3]} index={1} icons={['paintpalette','rectangle.3.group','slider.horizontal.3','globe','checkmark.shield','link']}/>
          <HyPlatform draft title={<>Ready to launch,<br/><Gradient>built to connect</Gradient></>}
            items={[{item:FLOW[4]},{item:FLOW[5]},{item:FLOW[6]}]}/>
          <HyChapter item={FLOW[7]} index={1}/>
        </div>
        :LAYOUT===11?<div id="player-experience">
          {FLOW.slice(0,4).map((item,i)=><TqSplit key={item.key} item={item} index={i}/>)}
          <TqCards draft title={<>Ready to launch,<br/><Gradient>built to connect</Gradient></>}
            items={[{item:FLOW[4],icon:'faceid'},{item:FLOW[5],icon:'arrow.down.app'},{item:FLOW[6],icon:'point.3.connected.trianglepath.dotted'}]}/>
          <TqSplit item={FLOW[7]} index={1}/>
        </div>
        :LAYOUT===13?<Panels id="player-experience" items={FLOW}
          steps={['Experience','Sportsbook','Engagement','Brand','Security','Launch','Integration','Omnichannel']}
          icons={{0:['iphone','bolt','dot.radiowaves.left.and.right','person.crop.circle'],2:['calendar','chart.bar','sparkles','tag','info.circle','arrow.triangle.2.circlepath'],3:['paintpalette','rectangle.3.group','slider.horizontal.3','globe','checkmark.shield','link']}}/>
        :LAYOUT===12?<Journey id="player-experience" chapters={[
          {label:'Experience',item:FLOW[0],icons:['apps.iphone','bolt.fill','play.circle.fill','person.crop.circle.fill']},
          {label:'Sportsbook',item:FLOW[1]},
          {label:'Engagement',item:FLOW[2],icons:['calendar.circle.fill','chart.bar.fill','sparkles','tag.fill','info.circle.fill','arrow.triangle.2.circlepath.circle.fill']},
          {label:'Brand',item:FLOW[3],icons:['paintpalette.fill','rectangle.3.group.fill','gearshape.fill','globe.europe.africa.fill','checkmark.shield.fill','link.circle.fill']},
          {label:'Security',item:FLOW[4]},
          {label:'Launch',item:FLOW[5]},
          {label:'Integration',item:FLOW[6]},
          {label:'Omnichannel',item:FLOW[7]},
        ]}/>
        :LAYOUT===11?<div id="player-experience">
          {FLOW.slice(0,4).map((item,i)=><TqSplit key={item.key} item={item} index={i}/>)}
          <TqCards draft title={<>Ready to launch,<br/><Gradient>built to connect</Gradient></>}
            items={[{item:FLOW[4],icon:'faceid'},{item:FLOW[5],icon:'arrow.down.app'},{item:FLOW[6],icon:'point.3.connected.trianglepath.dotted'}]}/>
          <TqSplit item={FLOW[7]} index={1}/>
        </div>
        :LAYOUT===13?<Panels id="player-experience" items={FLOW}
          steps={['Experience','Sportsbook','Engagement','Brand','Security','Launch','Integration','Omnichannel']}
          icons={{0:['iphone','bolt','dot.radiowaves.left.and.right','person.crop.circle'],2:['calendar','chart.bar','sparkles','tag','info.circle','arrow.triangle.2.circlepath'],3:['paintpalette','rectangle.3.group','slider.horizontal.3','globe','checkmark.shield','link']}}/>
        :LAYOUT===12?<Journey id="player-experience" items={FLOW}
          steps={['Experience','Sportsbook','Engagement','Brand','Security','Launch','Integration','Omnichannel']}
          icons={{0:['iphone','bolt','dot.radiowaves.left.and.right','person.crop.circle'],2:['calendar','chart.bar','sparkles','tag','info.circle','arrow.triangle.2.circlepath'],3:['paintpalette','rectangle.3.group','slider.horizontal.3','globe','checkmark.shield','link']}}/>
        :LAYOUT===7?<Cinematic id="player-experience" items={FLOW}/>
        :LAYOUT===8?<Gallery id="player-experience" groups={[PLAIN.slice(0,5),PLAIN.slice(5)]}/>
        :LAYOUT===9?<Tabs id="player-experience" groups={[{label:'Player experience',items:PLAIN.slice(0,3)},{label:'Your brand',items:PLAIN.slice(3,5)},{label:'Launch and integration',items:PLAIN.slice(5)}]}/>
        :<Flow id="player-experience" items={FLOW}/>}
        <Closing
          eyebrow="NATIVE MOBILE APP" lead="Mobile sports betting" accent="maximised"
          body={[
            'A fully-branded native application backed by Altenar\'s premium sportsbook technology creates a smoother user journey and gives players more reasons to return.',
            'Make the most of every interaction to strengthen repeat usage, support player retention and maximise the commercial value of your mobile channel.',
          ]}
          ctas={[{label:'Strengthen your mobile strategy',target:CONTACT,primary:true},{label:'Book a product demo',target:CONTACT}]}
        />
      </main>
      <SectionContact className="d44 d0 d1 d66 d67 d68 d69 d70 d6 d13 d71"/>
    </div>
    <SiteNavbar/>
    <SiteFooter/>
    <LayoutSwitch/>
  </div>;
}

createRoot(document.getElementById('root')!).render(<Page/>);