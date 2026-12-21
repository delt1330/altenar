import '../shared/font-trial';
import '../main';
import './theme.css';

import './glow/theme.css';
import '../shared/cases.css';
import '../shared/card-pattern.css';

import '../shared/typography.css';
import '../shared/navigation.css';
import '../shared/controls.css';
import '../shared/responsive.css';
import './mobile.css';
import {mountMonoType} from '../shared/mono-type';
import {mountHeadingPeriods} from '../shared/heading-periods';
import {mountCornerSmoothing} from '../shared/corner-smoothing';
import {mountReview} from '../review';

mountMonoType();mountCornerSmoothing();mountReview();mountHeadingPeriods();
