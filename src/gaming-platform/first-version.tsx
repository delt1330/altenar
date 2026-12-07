// Gaming Platform, first version of the layout (?layout=1), kept for comparison with the current one:
// Cards for the modular platform, icon tiles for one platform and front end, Sportsbook-style Tools,
// Local for reporting, labelled stand-ins for pictures, no closing block.
import React from 'react';
import {Hero,Tools,Cards,Features,Local} from '../product/blocks';

const CONTACT='#contact-sales';
const SF=(name:string)=>`/shared/sf-symbols/${name}.png`;

export const FirstVersion=()=><>
  {/* 1. Hero: what AGP is, three points, one button */}
  <Hero
    eyebrow="ALTENAR GAMING PLATFORM"
    lead="The complete solution" accent="for your iGaming operation."
    body="One integrated platform brings together your entire iGaming operation. From sportsbook and casino to player management, payments and compliance, the Altenar Gaming Platform (AGP) connects all the technology you need to manage and grow your business."
    ctas={[{label:'Request a demo',target:CONTACT,primary:true}]}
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
</>;
