// Front-End API · «Build it all. Or plug it in.» (Boris 21.12): the visuals of the shared integration bento (IntegrationBento in
// blocks.tsx, as AGP's). Sportsbook Front-End API: a request, the JSON coming back line by line and the operator's own card
// built from it, whose price then moves. Front-End Widgets Library: an operator's page whose empty slots take ready-made
// widgets one by one. Altenar Sportsbook Front End: what the operator switches on, while the version goes up on our side.
// Figma 9914:13592 theme (--ui-* in kit.css). Everything inside is demo data. The copy is in main.tsx; styles: integration.css.
import {useTicker} from '../product/blocks';
import {t} from '../product/lang';
import './integration.css';

const JSON_LINES:[string,string][]=[['"event"','"Flamengo – Palmeiras"'],['"minute"','63'],['"score"','[1, 0]'],['"market"','"1X2"'],['"odds"','[2.10, 3.40, 3.80]']];

/** The API: GET, the response line by line (0.6 s each), the card built from it, then the home price moves; 11 steps. */
export function ApiCall(){
  const [ref,step]=useTicker(11,600,10);
  const lines=Math.min(step,JSON_LINES.length),built=step>=6,moved=step>=8;
  return <div className="fa-api" ref={ref}>
    <div className="ib-panel fa-api__code">
      <div className="fa-api__req"><b>GET</b> /v2/events?live=true<em data-on={step>0?'':undefined}>200 OK</em></div>
      <code className="fa-api__json">
        <i>{'{'}</i>
        {JSON_LINES.map(([key,value],n)=><i key={key} data-on={n<lines?'':undefined}>&nbsp;&nbsp;<b>{key}</b>: {value}{n<JSON_LINES.length-1?',':''}</i>)}
        <i data-on={lines===JSON_LINES.length?'':undefined}>{'}'}</i>
      </code>
    </div>
    <div className="fa-api__flow" data-on={built?'':undefined}><i/></div>
    <div className="ib-panel fa-api__ui" data-on={built?'':undefined}>
      <small className="ib-mono">{t('Your front end','Ваш фронтенд')}</small>
      <div className="fa-api__match">
        <div><b>Flamengo</b><b>Palmeiras</b></div>
        <div className="fa-api__score"><em><i className="ib-live"/>63′</em><b>1</b><b>0</b></div>
      </div>
      <div className="ib-odds"><i data-on=""><small>1</small><b key={moved?'m':'s'} className={moved?'ib-fresh':undefined}>{moved?'2.05':'2.10'}</b></i><i><small>X</small><b>3.40</b></i><i><small>2</small><b>3.80</b></i></div>
    </div>
  </div>;
}

/** The widgets library: an operator's page (its own header, menu and content in grey) with three empty slots that take a
 *  widget each, one per 0.9 s, then hold and start over; 6 steps. */
export function WidgetSlots(){
  const [ref,step]=useTicker(6,900,3);
  const on=(n:number)=>step>n?'':undefined;
  return <div className="ib-panel fa-page" ref={ref}>
    <div className="fa-page__bar"><i/><i/><i/><small className="ib-mono">your-site.com</small></div>
    <div className="fa-page__body">
      <div className="fa-page__nav"><i/><i/><i/><i/></div>
      <div className="fa-page__main">
        <div className="fa-page__hero"/>
        <div className="fa-page__slots">
          <div className="fa-slot" data-on={on(0)}><div className="fa-slot__w">
            <div className="fa-slot__row"><small className="ib-mono">{t('Live','Лайв')}</small><em><i className="ib-live"/>63′</em></div>
            <div className="fa-slot__row"><b>Flamengo 1–0</b></div>
          </div></div>
          <div className="fa-slot" data-on={on(1)}><div className="fa-slot__w">
            <small className="ib-mono">{t('Top odds','Коэффициенты')}</small>
            <div className="ib-odds"><i><b>2.10</b></i><i data-on=""><b>3.40</b></i><i><b>3.80</b></i></div>
          </div></div>
        </div>
      </div>
      <div className="fa-slot fa-slot--side" data-on={on(2)}><div className="fa-slot__w">
        <small className="ib-mono">{t('Bet slip','Купон')}</small>
        <div className="fa-slot__pick"><b>Flamengo</b><em>2.10</em></div>
        <div className="fa-slot__cta"><b>{t('Place bet','Сделать ставку')}</b></div>
      </div></div>
    </div>
  </div>;
}

/** The full front end: three options the operator switches on one by one, then the version goes up with «Updated»; 6 steps. */
export function Release(){
  const [ref,step]=useTicker(6,1000,5);
  const options=[t('Cash out','Кэшаут'),t('Bet builder','Конструктор ставок'),t('Live streaming','Трансляции')];
  const updated=step>=4;
  return <div className="ib-panel fa-rel" ref={ref}>
    <div className="fa-rel__head"><b>{t('Sportsbook front end','Фронтенд спортсбука')}</b><em key={updated?'n':'o'} className={updated?'ib-fresh':undefined}>{updated?'v5.19':'v5.18'}</em></div>
    {options.map((label,n)=><div key={label} className="fa-rel__row" data-on={step>n?'':undefined}><b>{label}</b><i/></div>)}
  </div>;
}
