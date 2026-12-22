// Mobile App · «Fits your stack. Or runs on ours.» (Boris 21.12): the visuals of the shared integration bento (IntegrationBento
// in blocks.tsx, as AGP's). Flexible API connections: the app joined to the operator's PAM, sportsbook, casino and payments
// (the shared Hub). Standalone or with the full platform: the app on its own, then the platform's layers lighting up under
// it. One player journey: one bet that starts at a retail counter, is followed in the app and is cashed out on the web.
// Figma 9914:13592 theme (--ui-* in kit.css). Everything inside is demo data. The copy is in main.tsx; styles:
// integration.css.
import type {CSSProperties} from 'react';
import {Hub,Glyph,useTicker,symbol,PHONE_ICON,WEB_ICON} from '../product/blocks';
import {t} from '../product/lang';
import './integration.css';

/** Flexible API connections: the app at the core, the operator's systems around it. */
export const Connect=()=><Hub core={<Glyph icon={PHONE_ICON}/>} left={['PAM',t('Sportsbook','Спортсбук')]} right={[t('Casino','Казино'),t('Payments','Платежи')]}/>;

/** Standalone or full platform: three beats on its own, then the switch flips and the layers under the app light up one by
 *  one, a beat on the whole, and back; 8 steps of 0.9 s. */
export function Standalone(){
  const [ref,step]=useTicker(8,900,7);
  const full=step>=3,lit=full?step-2:0;
  const layers=[t('Web sportsbook','Веб-спортсбук'),t('Retail','Розница'),t('Trading and risk','Трейдинг и риски'),t('Back office','Бэк-офис')];
  return <div className="ma-mode" ref={ref}>
    <div className="ma-mode__switch" data-full={full?'':undefined}><i/><b data-on={full?undefined:''}>{t('Standalone','Отдельно')}</b><b data-on={full?'':undefined}>{t('Full platform','Вся платформа')}</b></div>
    <div className="ib-panel ma-phone">
      <div className="ma-phone__bar"><b>Live</b><em><i className="ib-live"/>63′</em></div>
      <div className="ma-phone__match"><div><b>Flamengo</b><b>Palmeiras</b></div><div><b>1</b><b>0</b></div></div>
      <div className="ib-odds"><i data-on=""><b>2.10</b></i><i><b>3.40</b></i><i><b>3.80</b></i></div>
      <div className="ma-phone__tabs"><i data-on=""/><i/><i/><i/></div>
    </div>
    <div className="ma-mode__link" data-on={full?'':undefined}/>
    <div className="ma-mode__layers">{layers.map((label,n)=><b key={label} data-on={n<lit?'':undefined}>{label}</b>)}</div>
  </div>;
}

/** One player journey: the bet moves from retail to mobile to web, a step every 1.8 s; the ticket under the channels says
 *  what happened there. */
export function Journey(){
  const [ref,step]=useTicker(3,1800,2);
  const channels=[
    {label:t('Retail','Розница'),icon:symbol('building.2.fill'),status:t('Placed at a counter','Ставка на кассе')},
    {label:t('Mobile','Приложение'),icon:PHONE_ICON,status:t('Followed live in the app','Следит в приложении')},
    {label:t('Web','Веб'),icon:WEB_ICON,status:t('Cashed out on the web','Кэшаут на сайте'),value:'+$34.00'},
  ];
  const now=channels[step];
  return <div className="ma-journey" ref={ref}>
    <div className="ma-journey__track" style={{'--at':step} as CSSProperties}>
      <i className="ma-journey__line"/><i className="ma-journey__dot"/>
      {channels.map((channel,n)=><div key={channel.label} className="ma-journey__node" data-on={n===step?'':undefined} data-done={n<step?'':undefined}><i><Glyph icon={channel.icon}/></i><small>{channel.label}</small></div>)}
    </div>
    <div className="ma-journey__ticket"><small className="ib-mono">#48213</small><b key={step} className="ma-journey__status">{now.status}</b>{now.value&&<em>{now.value}</em>}</div>
  </div>;
}
