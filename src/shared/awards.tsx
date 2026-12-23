// The list of industry awards, one for every page that shows it: Home and the event page. The heading above it
// is the page's own; the rows and their hover are here and in awards.css.
import React from 'react';
import './awards.css';

const AWARDS:[year:string,title:string,event:string][]=[
  ['2026','Best Sportsbook Supplier of the Year','SBC Awards Latinoamerica'],
  ['2026','Best Workplace','SIGMA Europe Awards'],
  ['2026','Best Online Sportsbook Providers','SIGMA Brazil'],
  ['2025','Best Live Betting Product','SIGMA South Asia Awards'],
  ['2025','Most Innovative Sportsbook Feature','SIGMA Euro-Med Awards'],
  ['2025','Best Workplace','SIGMA Europe Awards'],
];

export const AwardList=()=><div data-name="awards__list">
  {AWARDS.map(([year,title,event])=><div data-name="awards__row" key={year+title}><p>{year}</p><p>{title}</p><p>{event}</p></div>)}
</div>;
