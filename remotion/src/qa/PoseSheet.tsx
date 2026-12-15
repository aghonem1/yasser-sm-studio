import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Figure, P, Pose, loadFonts, FT} from '../trackb/kit';
// QA: every pose drawn large, facing right (top) and left (bottom). Check before any reel uses a pose.
export const PRAYER: Record<string, Pose> = {
  jalsa_old: {lean: 4, head: 10, aL: [30, 62], aR: [36, 68], lL: [86, -88], lR: [90, -86], seat: 1},
  jalsa: {lean: 2, head: 8, aL: [24, 70], aR: [30, 76], lL: [70, -92], lR: [74, -88], seat: 0},
};
export const PoseSheet: React.FC<{names?: string}> = () => {
  loadFonts();
  const pick = ['stand', 'takbir', 'folded', 'ruku', 'sujud', 'kneel', 'sit'];
  const all: [string, Pose][] = [...pick.map((n) => [n, P[n]] as [string, Pose]), ...Object.entries(PRAYER)];
  const cols = 4, cw = 1080 / cols, rh = 380;
  return (
    <AbsoluteFill style={{background: '#f4ecdf'}}>
      <svg width={1080} height={1920}>
        {all.map(([n, p], i) => {const x = (i % cols) * cw + cw / 2, y = Math.floor(i / cols) * rh + 330;
          return <g key={n}><line x1={x - 120} y1={y} x2={x + 120} y2={y} stroke="#999" strokeWidth={3} />
            <Figure x={x} y={y} pose={p} s={0.75} c="#25221f" />
            <text x={x} y={y + 40} textAnchor="middle" fontFamily={FT.enB} fontSize={30} fill="#a0461d">{n}</text></g>;})}
      </svg>
    </AbsoluteFill>
  );
};
