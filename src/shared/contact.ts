import type {createElement as CreateElement, useId as UseId, useState as UseState, FormEvent, MouseEvent, CSSProperties, ReactNode} from 'react';
import './contact.css';

type ContactProps = {
  className?: string;
  /** Called with the form when its last step is sent. There is no backend yet: the form then shows its thank-you panel. */
  onNext?: (form: HTMLFormElement) => void;
  /** Product pages: the first question lists every product (copy.js, common.form) with this page's product chosen.
   *  Without it (Home, Sportsbook) the list and the choice stay as they are. */
  product?: string;
  /** Event pages: the form books a meeting there. The heading and the first step change (the day, the person, the topic);
   *  steps 2 and 3 stay. `who` is the page's own select of people. */
  meeting?: {title: [string, string], text: string, days: string[], who: ReactNode};
};

// Every product, for the product pages' form (copy.js, common.form).
const allProducts = ['Turnkey Sportsbook', 'Retail / Land-based', 'White Label', 'Sportsbook API', 'Widgets Library', 'Mobile App', 'iGaming Platform', 'Managed Services'];

const groups = [
  {
    node: 111627, question: 'What are you launching?',
    options: ['Turnkey Sportsbook', 'Retail / Landbase', 'White Label', 'Sportsbook API', 'Managed Services'],
    initial: 'Turnkey Sportsbook',
  },
  {
    node: 111635, question: 'Where will you operate?',
    options: ['Latin America', 'Europe', 'North America', 'Africa & Asia', 'Global'],
  },
  {
    node: 111643, question: 'Licence status',
    options: ['Already licensed', 'Application in progress', 'Need guidance'],
  },
];

// Steps 2 and 3 (Boris, 21.12) ask what altenar.com's form asks (Details, Contacts, Info); region and licence are already in
// step 1. Every answer that is a choice is a chip, as in step 1; text fields only for names and contacts.
const person = [
  {name: 'firstName', placeholder: 'First name', required: true, autoComplete: 'given-name'},
  {name: 'lastName', placeholder: 'Last name', required: true, autoComplete: 'family-name'},
  {name: 'company', placeholder: 'Company', required: true, autoComplete: 'organization'},
  {name: 'title', placeholder: 'Job title (optional)', required: false, autoComplete: 'organization-title'},
];
// One channel, one field: the form asks only for the contact of the chosen channel (Boris, 23.12). All four fields stay in
// the form, so what is typed survives a change of mind; the hidden ones are disabled and are neither checked nor sent.
const PHONE = /^(?=(?:\D*\d){7})[\d\s()+.-]+$/;
const channels = {
  Email: {name: 'email', placeholder: 'Work email', type: 'email', autoComplete: 'email', valid: /^[^\s@]+@[^\s@]+\.[^\s@]+$/},
  Phone: {name: 'phone', placeholder: 'Phone number', type: 'tel', autoComplete: 'tel', valid: PHONE},
  WhatsApp: {name: 'whatsapp', placeholder: 'WhatsApp number', type: 'tel', autoComplete: 'tel', valid: PHONE},
  Telegram: {name: 'telegram', placeholder: 'Telegram username', type: 'text', autoComplete: 'off', valid: /\S/},
};
type Channel = keyof typeof channels;
const sources = ['Search', 'Recommendation', 'Event', 'Social media', 'Press', 'AI tools', 'Other'];

// The exported Turnkey page supplies its own React runtime, as it does for FAQ.
export function createContactSection({createElement: h, useId, useState}: {
  createElement: typeof CreateElement, useId: typeof UseId, useState: typeof UseState
}) {
  const part = (className: string, name?: string, node?: number) => ({
    className,
    'data-name': name,
    'data-node-id': node ? `4001:${node}` : undefined,
  });
  const image = (asset: string) => h('img', {
    alt: '', className: 'd20 d21 d22 d23 d24', src: `/assets/${asset}.svg`,
  });
  const stepLabel = 'd7 d8 d9 d100 d108 d11 d12 d6 d13 d109 d110 d65 d73';
  const groupLabel = 'd7 d8 d9 d87 d61 d88 d6 d13 d89 d110 d91 d17 d73';

  // Each step has its own button: mountSplitButtons rebuilds the button's insides, so React never changes them.
  function nextButton(label: string) {
    return h('button', {
      type: 'submit',
      className: 'd0 d1 d3 d6 d13 premium-primary split-button',
      'data-premium-split': 'true',
    },
    h('div', part('d0 d1 d35 d36 d3 d37 d38 d39 d6 d13', 'button-split__label'),
      h('div', part('d20 d40 d41 d42 d43', 'button__plate')),
      h('div', part('d20 d26 d29 d46 d47', 'button__cap'),
        h('div', {className: 'd20 d48'},
          h('img', {alt: '', className: 'd21 d23 d24', src: '/assets/imgButtonCap2.svg'}))),
      h('p', {className: 'd7 d8 d9 d10 d11 d12 d6 d13 d15 d50 d16 d17 d18', 'data-node-id': '3968:139928'}, label)),
    h('div', part('d0 d1 d36 d3 d4 d51 d6 d13 d52', 'button-split__arrow'),
      image('imgButtonSplitArrow1'),
      h('div', part('d6 d13 d53', 'button__icon'), image('imgButtonIcon'))));
  }

  function chip(name: string, value: string, selected: boolean, onPick?: (value: string) => void) {
    return h('label', {
      key: value, className: `${selected ? 'd43' : 'd58'} d0 d1 d54 d115 d3 d56 d6 d57 d13 choice-chip`,
    },
    h('input', {type: 'radio', name, value, defaultChecked: selected, onChange: onPick ? () => onPick(value) : undefined}),
    h('p', {
      className: `d9 d59 d60 d61 d62 d6 d13 ${selected ? 'd64 d50' : 'd63 d64'} d65 d18`,
      'data-node-id': selected ? '3974:35513' : '3974:35509',
    }, value));
  }

  return function ContactSection({className, onNext, product, meeting}: ContactProps) {
    const id = useId();
    const [step, setStep] = useState(1);
    const [channel, setChannel] = useState<Channel>('Email');
    const [invalid, setInvalid] = useState<string[]>([]);

    // Steps are stacked in one grid cell: the form keeps the height of the tallest one, so the button never moves.
    const go = (form: HTMLFormElement, next: number) => {
      setStep(next);
      requestAnimationFrame(() => form.querySelector<HTMLElement>(`[data-step="${next}"] ${next === 2 ? 'input' : '[tabindex="-1"]'}`)?.focus({preventScroll: true}));
    };
    const box = (n: number, ...children: ReactNode[]) => h('div', {
      key: n, className: 'contact__step', 'data-step': n, 'data-active': step === n ? '' : undefined, inert: step !== n,
    }, ...children);
    const group = (key: string | number, question: string, ...body: ReactNode[]) => {
      const labelId = `${id}-${key}`;
      return h('div', {...part('d0 d1 d66 d112 d67 d6 d13 d73', 'contact__group', typeof key === 'number' ? key : undefined), key},
        h('p', {...part(groupLabel, undefined, typeof key === 'number' ? key + 1 : undefined), id: labelId}, question),
        ...body.map((node, i) => i === 0 && Array.isArray(node)
          ? h('div', {...part('d113 d1 d114 d54 d67 d6 d13 d73', 'contact-group__options', typeof key === 'number' ? key + 2 : undefined), role: 'radiogroup', 'aria-labelledby': labelId}, ...node)
          : node));
    };
    const clear = (name: string) => () => invalid.includes(name) && setInvalid(invalid.filter(item => item !== name));
    const field = (f: {name: string, placeholder: string, required: boolean, autoComplete: string, type?: string, off?: boolean}) => h('label', {
      key: f.name, className: 'contact-field', 'data-invalid': invalid.includes(f.name) ? '' : undefined, hidden: f.off,
    }, h('input', {
      name: f.name, type: f.type ?? 'text', placeholder: f.placeholder, 'aria-label': f.placeholder, required: f.required, disabled: f.off,
      autoComplete: f.autoComplete, 'aria-invalid': invalid.includes(f.name) || undefined, onInput: clear(f.name),
    }));
    const back = (to: number) => h('button', {
      type: 'button', className: 'contact__back', onClick: (event: MouseEvent<HTMLButtonElement>) => go(event.currentTarget.form!, to),
    }, h('svg', {viewBox: '0 0 16 16', 'aria-hidden': true}, h('path', {d: 'M13 8H3m4.5-4.5L3 8l4.5 4.5', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5})), 'Back');
    const actions = (...children: ReactNode[]) => h('div', part('d0 d1 d112 d3 d6 d13 d73', 'contact__actions'), ...children);
    const label = (text: string) => h('p', {className: stepLabel, 'data-ui-type': 'form-step', tabIndex: -1}, text);
    const contact = channels[channel];

    return h('div', {
      className: `${className ?? 'd44 d0 d1 d66 d67 d68 d69 d70 d6 d13 d71'} premium-contact`,
      'data-node-id': '4011:41478',
      'data-shared-contact': '',
      // Background glow strength over Contact (altenar-glow.js), same as the hero.
      'data-glow-weights': '0.15,0.34',
      'data-meeting': meeting ? '' : undefined,
    }, h('div', part('d72 d68 d6 d13 d73', 'contact__panel', 111617),
      h('div', part('d9 d20 d0 d1 d66 d83 d67 d84 d68 d85 d86', 'contact__lead', 111620),
        h('p', part('d7 d8 d87 d61 d88 d6 d13 d89 d90 d91 d17 d73', undefined, 111621), meeting ? 'Meeting request' : 'Contact sales'),
        h('div', part('d92 d93 d11 d94 d6 d13 d95 d50 d96 d73 premium-heading', undefined, 111622),
          h('p', null, meeting ? meeting.title[0] : 'Ready to grow?'),
          h('p', null, h('span', {
            className: 'premium-gradient', 'data-gradient-filled': 'false', style: {'--gradient-angle': '89.3524deg'} as CSSProperties,
          }, meeting ? meeting.title[1] : "Let's talk"))),
        h('p', part('d100 d101 d11 d62 d6 d13 d102 d103 d91 d16 d73', undefined, 111623),
          meeting ? meeting.text : 'Partner with the sportsbook platform trusted by operators across 50+ regulated markets. Tailored technology, proven performance.')),
      h('form', {
        ...part('d20 d0 d1 d66 d104 d67 d105 d106 d107', 'contact__form', 111624),
        'aria-label': meeting ? meeting.title.join(' ') : 'Contact sales',
        noValidate: true,
        onSubmit: (event: FormEvent<HTMLFormElement>) => {
          event.preventDefault();
          const form = event.currentTarget;
          if (step === 1) return go(form, 2);
          if (step === 2) {
            const data = new FormData(form);
            const required = [...person.filter(f => f.required).map(f => f.name), contact.name];
            const wrong = required.filter(name => {
              const value = String(data.get(name) ?? '').trim();
              return name === contact.name ? !contact.valid.test(value) : !value;
            });
            setInvalid(wrong);
            if (wrong.length) return form.querySelector<HTMLInputElement>(`[name="${wrong[0]}"]`)?.focus();
            return go(form, 3);
          }
          if (step === 3) {
            onNext?.(form);
            return go(form, 4);
          }
        },
      },
      h('div', {className: 'contact__steps', 'data-name': 'contact__steps'},
        box(1,
          h('p', {...part(stepLabel, undefined, 111625), 'data-ui-type': 'form-step', tabIndex: -1}, 'Step 1 of 3'),
          h('div', part('d0 d1 d66 d111 d67 d6 d13 d73', 'contact__groups', 111626),
            meeting ? [
              group('day', 'Which day suits you?', meeting.days.map((day, i) => chip(`${id}-day`, day, i === 0))),
              group('who', 'Who would you like to meet?', meeting.who),
              group('topic', 'What would you like to discuss?', groups[0].options.map(value => chip(`${id}-topic`, value, value === groups[0].initial))),
            ] : groups.map(item => product && item.node === groups[0].node ? {...item, options: allProducts, initial: product} : item)
              .map(({node, question, options, initial}) => group(node, question, options.map(value => chip(`${id}-${node}`, value, value === initial))))),
          actions(
            h('p', part('d9 d116 d100 d101 d11 d62 d117 d6 d102 d110 d91 d16', undefined, 111650), meeting ? 'Contact details come next.' : 'No sales call unless you ask for one.'),
            nextButton('Next step'))),
        box(2,
          label('Step 2 of 3'),
          h('div', part('d0 d1 d66 d111 d67 d6 d13 d73', 'contact__groups'),
            group('person', 'About you', h('div', {key: 'fields', className: 'contact__fields'}, ...person.map(field))),
            group('channel', 'How should we reach you?',
              Object.keys(channels).map(value => chip(`${id}-channel`, value, value === 'Email', picked => {setChannel(picked as Channel); setInvalid([]);})),
              h('div', {key: 'fields', className: 'contact__fields', 'data-single': ''},
                ...Object.values(channels).map(({valid, ...item}) => field({...item, required: true, off: item.name !== contact.name}))))),
          actions(back(1), nextButton('Next step'))),
        box(3,
          label('Step 3 of 3'),
          h('div', part('d0 d1 d66 d111 d67 d6 d13 d73', 'contact__groups'),
            group('sportsbook', 'Do you already run a sportsbook?', ['Yes', 'Not yet'].map(value => chip(`${id}-sportsbook`, value, false))),
            group('source', 'How did you hear about us?', sources.map(value => chip(`${id}-source`, value, false))),
            group('message', 'Anything else?', h('label', {key: 'message', className: 'contact-field'},
              h('textarea', {name: 'message', rows: 2, placeholder: 'Website, current platform, licences or questions (optional)', 'aria-label': 'Message'})))),
          actions(back(2), nextButton('Send request'))),
        box(4,
          h('div', {className: 'contact__done'},
            h('p', {className: 'contact__done-title', tabIndex: -1}, 'Thank you'),
            h('p', {className: 'contact__done-text', 'data-ui-type': 'form-note'}, 'Our team will get back to you shortly.')))))));
  };
}
