// Build-time entry used by scripts/prerender.mjs to render the page to static
// HTML. Not loaded in the browser.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.tsx';

export { LAB_INFO, MEMBERS } from './data.ts';
export { RESEARCH } from './research/index.ts';

export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
