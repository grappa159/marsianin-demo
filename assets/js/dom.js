export function el(tag, className = '', caption = '') {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = caption;
  return node;
}

export function link(caption, href, className = '') {
  const anchor = el('a', className, caption);
  anchor.href = href;
  return anchor;
}

export function button(caption, className = '') {
  const control = el('button', className, caption);
  control.type = 'button';
  return control;
}

export function icon(name) {
  const namespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(namespace, 'svg');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(namespace, 'use');
  use.setAttribute('href', '#i-' + name);
  svg.append(use);
  return svg;
}

export function readPreference(key) {
  try {
    return localStorage.getItem('marsianin:' + key);
  } catch {
    return null;
  }
}

export function savePreference(key, value) {
  try {
    localStorage.setItem('marsianin:' + key, value);
  } catch {
    // The controls remain usable when the browser blocks storage.
  }
}
