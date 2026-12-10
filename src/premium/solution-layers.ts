// Right column of Solutions (Figma 9572:54621 layers-block__accordion): the components of a product
// illustration. Exactly one item is open and matches the highlighted layer of the art; pointing at a
// layer opens its item, and pointing at or pressing an item highlights its layer.
export type SolutionLayer = {title: string; description: string};

export function createLayerList(panel: number, items: readonly SolutionLayer[]) {
  const list = document.createElement('ul');
  list.className = 'solution-layer-list';
  list.dataset.panel = String(panel);
  items.forEach((item, i) => {
    const row = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'solution-layer';
    button.dataset.index = String(i);
    button.setAttribute('aria-pressed', 'false');
    const title = document.createElement('span');
    title.className = 'solution-layer__title';
    title.textContent = item.title;
    const body = document.createElement('span');
    body.className = 'solution-layer__body';
    const text = document.createElement('span');
    text.className = 'solution-layer__text';
    text.textContent = item.description;
    body.append(text);
    button.append(title, body);
    row.append(button);
    list.append(row);
  });
  return list;
}

// select(i) highlights layer i in the art while the pointer or focus is on its item; release() lets the
// art rest again. A tap keeps the highlight until the next one. The art calls mark(i) when its highlight
// changes, so the open item is always the last layer pointed at or chosen.
export function linkLayerList(list: HTMLElement | null, select: (index: number) => void, release: () => void) {
  const buttons = list ? Array.from(list.querySelectorAll<HTMLButtonElement>('.solution-layer')) : [];
  const mark = (index: number) => buttons.forEach((button, i) => {
    button.classList.toggle('is-active', i === index);
    button.setAttribute('aria-pressed', String(i === index));
  });
  const bindings = buttons.map((button, i) => {
    const on = () => select(i);
    button.addEventListener('pointerenter', on);
    button.addEventListener('focus', on);
    button.addEventListener('click', on);
    return () => {
      button.removeEventListener('pointerenter', on);
      button.removeEventListener('focus', on);
      button.removeEventListener('click', on);
    };
  });
  const leave = (event: PointerEvent) => {if (event.pointerType !== 'touch') release();};
  const blur = (event: FocusEvent) => {if (!list!.contains(event.relatedTarget as Node)) release();};
  list?.addEventListener('pointerleave', leave);
  list?.addEventListener('focusout', blur);
  return {mark, dispose: () => {
    bindings.forEach(fn => fn());
    list?.removeEventListener('pointerleave', leave);
    list?.removeEventListener('focusout', blur);
  }};
}

// The art's global pointer tracking leaves the list alone, or crossing it would drop the highlight.
export const overLayerList = (event: Event) => (event.target as Element | null)?.closest?.('.solution-layer-list') != null;
