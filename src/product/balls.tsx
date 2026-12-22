// Four sports drawn as line icons, 64 × 64: Sportsbook «More ways to grow» (Priority, LiveEdit in card-visuals.tsx) and the Widgets benefits (benefit-visuals.tsx).
import React,{type ReactNode} from 'react';
import {t} from './lang';

const FOOTBALL=t('Football','Футбол'),HOCKEY=t('Ice hockey','Хоккей'),RUGBY=t('Rugby','Регби'),BASKETBALL=t('Basketball','Баскетбол');
export const BALLS:[string,ReactNode][]=[
  [FOOTBALL,<><circle cx="32" cy="32" r="24"/><path d="M32 24l7.6 5.5-2.9 9H27.3l-2.9-9z"/><path d="M32 24v-7M39.6 29.5l6.7-2.1M36.7 38.5l4.1 5.6M27.3 38.5l-4.1 5.6M24.4 29.5l-6.7-2.1M32 17l-9.8-6.9M32 17l9.8-6.9M46.3 27.4l3.5-11.5M46.3 27.4l9.6 7.1M40.8 44.1L52.8 44M40.8 44.1L37 55.5M23.2 44.1L27 55.5M23.2 44.1L11.2 44M17.7 27.4l-9.6 7.1M17.7 27.4l-3.5-11.5"/></>],
  [HOCKEY,<><ellipse cx="32" cy="25" rx="24" ry="10"/><path d="M8 25v14c0 5.5 10.7 10 24 10s24-4.5 24-10V25"/></>],
  [RUGBY,<g transform="rotate(-38 32 32)"><path d="M5 32c6-11 15.500-16 27-16s21 5 27 16c-6 11-15.500 16-27 16S11 43 5 32z"/><path d="M20 32h24M25 28.500v7M32 28.500v7M39 28.500v7"/></g>],
  [BASKETBALL,<><circle cx="32" cy="32" r="24"/><path d="M32 8v48M8 32h48M15 15c5.500 4.500 8.500 10.400 8.500 17S20.500 44.500 15 49M49 15c-5.500 4.500-8.500 10.400-8.500 17s3 12.500 8.500 17"/></>],
];
