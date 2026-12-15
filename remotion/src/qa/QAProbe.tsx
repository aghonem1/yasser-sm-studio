import React from 'react';
import {useCurrentFrame, getInputProps, delayRender, continueRender} from 'remotion';
// QA probe (15 Dec 2026). With inputProps {qa: true}, logs the on-screen box (in 1080×1920 frame pixels) and effective opacity of
// every element tagged data-qa="text:…" (text), "fig:…" (figures and props) or "over:…" (overlay cards and text meant to sit on art).
// qa_layout.mjs reads the log and fails the reel on overlaps, text in Instagram's UI zones, or text on frame 0.
// Measured one animation frame after commit (layout final), relative to this probe's own full-frame box.
export const QAProbe: React.FC = () => {
  const f = useCurrentFrame();
  const ref = React.useRef<HTMLDivElement>(null);
  const qa = !!(getInputProps() as any).qa;
  React.useEffect(() => {
    if (!qa) return;
    const h = delayRender('qa-probe');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const root = ref.current!; const R = root.getBoundingClientRect(); const sx = 1080 / (R.width || 1080), sy = 1920 / (R.height || 1920);
      const scope = root.parentElement || document;
      const out: any[] = [];
      scope.querySelectorAll('[data-qa]').forEach((el) => {
        let o = 1; let e: any = el;
        while (e && e !== scope) {const cs = getComputedStyle(e); o *= parseFloat(cs.opacity || '1'); if (cs.display === 'none' || cs.visibility === 'hidden') o = 0; e = e.parentElement || e.parentNode;}
        let r: {left: number; top: number; right: number; bottom: number; width: number; height: number} = el.getBoundingClientRect();
        if ((el.getAttribute('data-qa') || '').startsWith('text:')) {   // text: the union of the glyph boxes, not the (often full-width) container
          const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n: Node | null; let L = 1e9, T = 1e9, Rr = -1e9, B = -1e9;
          while ((n = w.nextNode())) {if (!n.textContent || !n.textContent.trim()) continue; const rg = document.createRange(); rg.selectNodeContents(n);
            for (const q of Array.from(rg.getClientRects())) {if (q.width < 1) continue; L = Math.min(L, q.left); T = Math.min(T, q.top); Rr = Math.max(Rr, q.right); B = Math.max(B, q.bottom);}}
          if (Rr < L) return; r = {left: L, top: T, right: Rr, bottom: B, width: Rr - L, height: B - T};
        }
        if (r.width < 2 || r.height < 2) return;
        out.push([el.getAttribute('data-qa'), Math.round((r.left - R.left) * sx), Math.round((r.top - R.top) * sy), Math.round((r.right - R.left) * sx), Math.round((r.bottom - R.top) * sy), Math.round(o * 100) / 100]);
      });
      console.log('QA' + JSON.stringify({f, w: Math.round(R.width), out}));
      continueRender(h);
    }));
  }, [f, qa]);
  return qa ? <div ref={ref} style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none'}} /> : null;
};
