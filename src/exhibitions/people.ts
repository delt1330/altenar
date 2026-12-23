// The sales team and the regions they cover, for the Exhibitions page and the event pages. Names, roles, languages and the
// region on the card: Figma 10333:60146; regions for the filter, time zones and booking: altenar.com/meetings (22 December).
import {t} from '../product/lang';
import type {Language,Member} from '../product/events';
import type {Option} from '../product/controls';

export const PHOTO=(name:string)=>`/exhibitions/${name}.webp`;

export const EVERYWHERE:Option={value:'all',label:t('All regions','Все регионы')};
export const EUROPE:Option={value:'europe',label:t('Europe','Европа')},AFRICA:Option={value:'africa',label:t('Africa','Африка')};
export const NORTH:Option={value:'north-america',label:t('North America','Северная Америка')},LATIN:Option={value:'latin-america',label:t('Latin America','Латинская Америка')};
export const ASIA:Option={value:'asia',label:t('Asia','Азия')},AUSTRALIA:Option={value:'australia',label:t('Australia','Австралия')};
export const ZONES:Option[]=[{value:'all',label:t('All time zones','Все часовые пояса')},...['GMT+2','GMT+1','GMT−3'].map(zone=>({value:zone,label:zone}))];

const LATAM=t('LATAM','Лат. Америка'),MULTI=t('Multi-regional','Несколько регионов');
type Role=[en:string,ru:string];
const MANAGER:Role=['Sales Manager','Менеджер по продажам'],DIRECTOR:Role=['Sales Director','Директор по продажам'];
// Languages as on altenar.com/meetings, where American and British English have their own flags.
const ENGLISH=t('English','Английский');
const US={flag:'/shared/flags/us.svg',name:t('English (US)','Английский (США)'),short:ENGLISH},GB={flag:'/shared/flags/gb.svg',name:t('English (UK)','Английский (Великобритания)'),short:ENGLISH};
const language=(flag:string,name:string):Language=>({flag:`/shared/flags/${flag}.svg`,name,short:name});
const ES=language('es',t('Spanish','Испанский')),GR=language('gr',t('Greek','Греческий'));
const IT=language('it',t('Italian','Итальянский')),MT=language('mt',t('Maltese','Мальтийский'));
// The booking page is the same for everyone, as on altenar.com/meetings.
const CALL='https://calendly.com/d/cx63-5nq-crx?utm_content=english';
const person=(slug:string,name:string,role:Role,tag:string,zone:string,languages:Language[],regions:Option[],size:[number,number]):Member=>({name,role:t(...role),title:role[0],tag,zone,languages,call:CALL,regions:regions.map(region=>region.value),size,photo:PHOTO(slug),href:`https://altenar.com/${slug}/`});

export const TEAM:Member[]=[
  person('nicolas-seccatore','Nicolás Seccatore',MANAGER,LATAM,'GMT−3',[US,ES],[LATIN],[261,266]),
  {film:'/exhibitions/alejandro-cazorla.mp4',filmSize:[384,288],...person('alejandro-cazorla','Alejandro Cazorla',DIRECTOR,EUROPE.label,'GMT+2',[GB,ES],[EUROPE,LATIN],[308,269])},
  person('mitchell-harrison','Mitchell Harrison',DIRECTOR,AFRICA.label,'GMT+1',[GB],[AFRICA,EUROPE],[296,296]),
  person('diego-salas','Diego Salas Larrota',DIRECTOR,LATAM,'GMT+2',[GB,ES],[EUROPE,LATIN,ASIA,AUSTRALIA],[285,285]),
  person('vagelis-bairlis','Vagelis Bairlis',['Head of Sales Operations','Руководитель Sales Operations'],MULTI,'GMT+2',[GB,GR],[EUROPE,AFRICA,ASIA,AUSTRALIA],[285,285]),
  person('matthew-ferrara','Matthew Ferrara',MANAGER,NORTH.label,'GMT−3',[US],[NORTH],[293,293]),
  person('francesco-papallo','Francesco Papallo',['Regional Director','Региональный директор'],EUROPE.label,'GMT+2',[GB,IT],[EUROPE],[295,295]),
  person('jacob-portelli','Jacob Portelli',MANAGER,EUROPE.label,'GMT+2',[GB,MT],[EUROPE,AFRICA,ASIA],[306,306]),
  {film:'/exhibitions/charlie-williams.mp4',...person('charlie-williams','Charlie Williams',['Commercial Director','Коммерческий директор'],NORTH.label,'GMT+2',[US],[EUROPE,AFRICA,NORTH,LATIN,ASIA,AUSTRALIA],[281,281])},
];
