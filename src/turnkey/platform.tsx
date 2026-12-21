// Turnkey, Flexible platform: the panels of the pinned stepper (PlatformSteps). Figma 10101:60035: the player's sportsbook
// (Sports · Live) at the back, a back-office tool in front. Step 1 is the Figma pair as drawn (Widgets configuration over the
// sportsbook); Figma has no fronts for steps 2–5, so they are the tools of the old /Sportsbook/ illustrations (sports menu,
// bonus campaigns, bet list, business support) redrawn in the same panel style. Demo data throughout.
import React from 'react';
import {t} from '../product/lang';
import {UiTabs,UiSports,UiBlock,UiEmptySlip,UiMatch,UiZones,UiPills,type Stage} from '../product/blocks';
import './platform.css';

/** The sportsbook the player sees. data-mark lights a block for the steps it serves: the live widget for the widget editor
 *  (0), the sports and leagues for the menu settings (1). */
const Sportsbook=()=><>
  <UiTabs items={[t('Sports','Спорт'),t('Live','Лайв')]}/>
  <div data-mark="1" className="tk-mark"><UiSports items={[['football',t('Football','Футбол')],['basketball',t('Basketball','Баскетбол')],['tennis',t('Tennis','Теннис')]]}/></div>
  <div className="tk-sportsbook">
    <div data-mark="1" className="tk-mark"><UiBlock title={t('Top Leagues','Топ-лиги')}><div className="pp-ui__cells"><span>La Liga</span><span>Serie A</span><span>Premier League</span></div></UiBlock></div>
    <div className="tk-sportsbook__row">
      <div data-mark="0" className="tk-mark tk-mark--live"><UiBlock title={t('Live Now','Лайв сейчас')} live="LIVE">
        <div className="tk-sportsbook__events">
          <UiMatch compact meta="La Liga" clock="56′" home="Atlético Madrid" away="Barcelona" score={[1,0]} odds={[['1','2.10'],['X','4.50'],['2','2.75']]}/>
          <UiMatch compact meta="Serie A" clock="62′" home="Fiorentina" away="Juventus" score={[1,1]} odds={[['1','3.35'],['X','3.00'],['2','2.30']]}/>
        </div>
      </UiBlock></div>
      <UiBlock title={t('Betslip','Купон')}><UiEmptySlip/></UiBlock>
    </div>
  </div>
</>;

const Toggle=({on}:{on?:boolean})=><i className="tk-toggle" data-on={on?'':undefined} aria-hidden="true"/>;

// 1. The widget editor (Figma 10101:60067): the Live Now widget picked on the overview page.
const Widgets=()=><UiZones title={t('Widgets configuration','Настройка виджетов')} pills={[t('Overview','Обзор'),t('Desktop','Десктоп')]} columns={[
  [{label:t('Navigation','Навигация')},{label:t('Top Leagues','Топ-лиги')}],
  [{label:t('Top Sport Bar','Виды спорта')},{label:t('Top Events','Топ‑события')},{label:t('Live Now','Лайв сейчас'),on:true},{label:t('Upcoming','Скоро')}],
  [{label:t('Betslip','Купон')}],
]}/>;

// 2. Menu settings (the CMS): which sports and championships show, in what order, per brand and language.
const Menu=()=><>
  <div className="tk-head"><p className="pp-ui__title pp-ui__title--lg">{t('Sports menu','Меню спорта')}</p><span className="tk-meta">{t('4 brands','4 бренда')}</span></div>
  <UiPills items={[t('Menu','Меню'),t('Top leagues order','Порядок топ-лиг')]}/>
  <ul className="tk-list">
    <li data-on=""><b>⋮⋮</b>Premier League<Toggle on/></li>
    <li><b>⋮⋮</b>Championship<Toggle on/></li>
    <li><b>⋮⋮</b>FA Cup<Toggle on/></li>
    <li><b>⋮⋮</b>League One<Toggle/></li>
  </ul>
  <p className="tk-foot">{t('Languages','Языки')}: EN · ES · PT <span>{t('Publish','Опубликовать')}</span></p>
</>;

// 3. Bonus engine: campaigns from acquisition to retention.
const Bonuses=()=><>
  <div className="tk-head"><p className="pp-ui__title pp-ui__title--lg">{t('Bonus campaigns','Бонусные кампании')}</p><span className="tk-action">+ {t('Add campaign','Кампания')}</span></div>
  <div className="tk-table">
    <p className="tk-table__head"><span>{t('Campaign','Кампания')}</span><span>{t('Type','Тип')}</span><span>{t('Status','Статус')}</span></p>
    <p data-on=""><span>{t('Welcome free bet','Фрибет новичку')}</span><span>{t('Free bet','Фрибет')}</span><span className="tk-status" data-tone="live">{t('Live','Идёт')}</span></p>
    <p><span>{t('Weekend boost','Буст выходных')}</span><span>{t('Odds boost','Буст')}</span><span className="tk-status" data-tone="live">{t('Live','Идёт')}</span></p>
    <p><span>{t('Matchday cashback','Кэшбэк тура')}</span><span>{t('Cashback','Кэшбэк')}</span><span className="tk-status" data-tone="wait">{t('Scheduled','Ожидает')}</span></p>
    <p><span>{t('Returning players','Возвращение')}</span><span>{t('Free bet','Фрибет')}</span><span className="tk-status">{t('Draft','Черновик')}</span></p>
  </div>
  <p className="tk-foot">{t('Max bonus','Макс. бонус')} €20.00 · {t('Rollover','Отыгрыш')} ×5</p>
</>;

// 4. Risk: the bet list with an automated alert on an unusual pattern.
const Risk=()=><>
  <div className="tk-head"><p className="pp-ui__title pp-ui__title--lg">{t('Bet list','Список ставок')}</p><span className="tk-meta"><Toggle on/>{t('Auto update','Автообновление')}</span></div>
  <p className="tk-alert"><i aria-hidden="true"/><b>{t('Alert','Сигнал')}</b>{t('Unusual pattern on BT-30412','Необычная схема: BT-30412')}</p>
  <div className="tk-table tk-table--bets">
    <p className="tk-table__head"><span>{t('Bet ID','Ставка')}</span><span>{t('Stake','Сумма')}</span><span>{t('Status','Статус')}</span></p>
    <p data-on=""><span className="tk-id">BT-30412</span><span>€100.00</span><span className="tk-status" data-tone="wait">{t('Review','Проверка')}</span></p>
    <p><span className="tk-id">BT-30413</span><span>€30.00</span><span className="tk-status" data-tone="live">{t('Accepted','Принята')}</span></p>
    <p><span className="tk-id">BT-30414</span><span>€10.00</span><span className="tk-status" data-tone="live">{t('Accepted','Принята')}</span></p>
    <p><span className="tk-id">BT-30415</span><span>€100.00</span><span className="tk-status" data-tone="wait">{t('Limited','Лимит')}</span></p>
  </div>
</>;

// 5. Support: the operator's chat with the business support team.
const Support=()=><>
  <div className="tk-head"><p className="pp-ui__title pp-ui__title--lg">{t('Business support','Поддержка бизнеса')}</p><span className="tk-meta tk-meta--on"><i aria-hidden="true"/>24/7</span></div>
  <div className="tk-chat">
    <p data-from="me"><small>{t('Operator','Оператор')}</small>{t('Could you check why bet BT-30415 was voided?','Почему ставку BT-30415 аннулировали?')}</p>
    <p><small>{t('Support','Поддержка')}</small>{t('Please share the event ID and we’ll review the settlement.','Пришлите ID события, проверим расчёт.')}</p>
    <p data-from="me"><small>{t('Operator','Оператор')}</small>EV-2001 · 1X2</p>
  </div>
  <p className="tk-input">{t('Type a message…','Сообщение…')}</p>
</>;

export const PLATFORM_BACK={screen:<Sportsbook/>};
// Figma 10101:60035, measured from its panels: back 434 wide, front 386 wide, 189 right of it and 164 lower.
export const PLATFORM_STAGE:Stage={w:575,h:480,back:[434,0,0],front:[386,189,164]};
export const platformPanels=[<Widgets key="w"/>,<Menu key="m"/>,<Bonuses key="b"/>,<Risk key="r"/>,<Support key="s"/>];
