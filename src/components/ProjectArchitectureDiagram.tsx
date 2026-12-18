import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Play, Cpu, Database, Shield, ArrowRightLeft, BarChart3, BookOpen } from 'lucide-react';
import { DiagramId, DiagramNodeInfo } from '../data/projects';
import { Lang } from '../data/content';

interface ProjectArchitectureDiagramProps {
  diagramId: DiagramId;
  nodes: DiagramNodeInfo[];
  lang: Lang;
  replayLabel: string;
  hintLabel: string;
}

const NODE_POSITIONS: Record<DiagramId, { x: number; y: number }[]> = {
  auctions: [
    { x: 110, y: 120 },
    { x: 295, y: 120 },
    { x: 485, y: 120 },
    { x: 675, y: 120 },
  ],
  'clinic-triage': [
    { x: 110, y: 120 },
    { x: 315, y: 120 },
    { x: 585, y: 65 },
    { x: 585, y: 175 },
  ],
  'fmcg-import': [
    { x: 110, y: 120 },
    { x: 295, y: 120 },
    { x: 485, y: 120 },
    { x: 675, y: 120 },
  ],
  'sme-bi': [
    { x: 110, y: 120 },
    { x: 300, y: 120 },
    { x: 500, y: 72 },
    { x: 500, y: 168 },
  ],
  'edtech-tabuk': [
    { x: 110, y: 120 },
    { x: 330, y: 68 },
    { x: 330, y: 172 },
    { x: 620, y: 120 },
  ],
  'ai-audit': [
    { x: 110, y: 120 },
    { x: 295, y: 120 },
    { x: 485, y: 120 },
    { x: 675, y: 120 },
  ],
};

const CONNECTORS: Record<DiagramId, { d: string; from: number; to: number }[]> = {
  auctions: [
    { d: 'M 190 120 L 215 120', from: 0, to: 1 },
    { d: 'M 375 120 L 405 120', from: 1, to: 2 },
    { d: 'M 565 120 L 595 120', from: 2, to: 3 },
  ],
  'clinic-triage': [
    { d: 'M 190 120 L 235 120', from: 0, to: 1 },
    { d: 'M 395 110 C 445 110, 445 65, 500 65', from: 1, to: 2 },
    { d: 'M 395 130 C 445 130, 445 175, 500 175', from: 1, to: 3 },
  ],
  'fmcg-import': [
    { d: 'M 190 120 L 215 120', from: 0, to: 1 },
    { d: 'M 375 120 L 405 120', from: 1, to: 2 },
    { d: 'M 565 120 L 595 120', from: 2, to: 3 },
  ],
  'sme-bi': [
    { d: 'M 190 120 L 220 120', from: 0, to: 1 },
    { d: 'M 380 110 C 410 110, 410 72, 420 72', from: 1, to: 2 },
    { d: 'M 380 130 C 410 130, 410 168, 420 168', from: 1, to: 3 },
  ],
  'edtech-tabuk': [
    { d: 'M 190 110 C 225 110, 225 68, 250 68', from: 0, to: 1 },
    { d: 'M 190 130 C 225 130, 225 172, 250 172', from: 0, to: 2 },
    { d: 'M 410 68 C 480 68, 480 110, 540 110', from: 1, to: 3 },
    { d: 'M 410 172 C 480 172, 480 130, 540 130', from: 2, to: 3 },
  ],
  'ai-audit': [
    { d: 'M 190 120 L 215 120', from: 0, to: 1 },
    { d: 'M 375 120 L 405 120', from: 1, to: 2 },
    { d: 'M 565 120 L 595 120', from: 2, to: 3 },
  ],
};

function getIcon(diagramId: DiagramId, idx: number) {
  if (idx === 0) return ArrowRightLeft;
  if (diagramId === 'clinic-triage' && idx === 3) return Shield;
  if (diagramId === 'sme-bi' && idx >= 2) return BarChart3;
  if (diagramId === 'ai-audit' && idx === 3) return BookOpen;
  if (idx === 1) return Database;
  return Cpu;
}

export function ProjectArchitectureDiagram({
  diagramId,
  nodes,
  lang,
  replayLabel,
  hintLabel,
}: ProjectArchitectureDiagramProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [replayTick, setReplayTick] = useState(0);

  const positions = NODE_POSITIONS[diagramId];
  const connectors = CONNECTORS[diagramId];
  const selectedNode = nodes[selectedIdx] || nodes[0];

  return (
    <div className="bg-[#08101C] border border-[#283A56] p-4 sm:p-5">
      {/* Diagram Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#283A56]/80">
        <div className="flex items-center gap-2 text-xs text-[#B9B19A]">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E0BE6A] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E0BE6A]" />
          </span>
          <span>{hintLabel}</span>
        </div>

        <motion.button
          type="button"
          onClick={() => setReplayTick((t) => t + 1)}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold border border-[#E0BE6A]/60 text-[#E0BE6A] hover:bg-[#E0BE6A]/10 transition-colors cursor-pointer"
        >
          <Play className="w-3 h-3" />
          <span>{replayLabel}</span>
        </motion.button>
      </div>

      {/* Desktop / Tablet Interactive SVG Topology Canvas */}
      <div dir="ltr" className="hidden sm:block relative w-full overflow-hidden bg-[#0A1320] border border-[#1E2E47] p-2">
        <svg
          key={`${diagramId}-${replayTick}`}
          viewBox="0 0 780 240"
          className="w-full h-auto select-none"
          role="img"
          aria-label="System architecture blueprint"
        >
          <defs>
            <pattern id={`grid-${diagramId}`} width="24" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="#E0BE6A"
                strokeOpacity="0.06"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="780" height="240" fill={`url(#grid-${diagramId})`} />

          {/* Animated Signal Connectors */}
          {connectors.map((conn, cIdx) => {
            const highlighted = selectedIdx === conn.from || selectedIdx === conn.to;
            return (
              <g key={`${conn.d}-${cIdx}`}>
                <path
                  d={conn.d}
                  fill="none"
                  stroke="#283A56"
                  strokeWidth="2"
                />
                <motion.path
                  d={conn.d}
                  fill="none"
                  stroke="#E0BE6A"
                  strokeOpacity={highlighted ? 0.95 : 0.5}
                  strokeWidth={highlighted ? 2.5 : 1.75}
                  strokeDasharray="6 6"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1, strokeDashoffset: [0, -24] }}
                  transition={{
                    pathLength: { duration: 0.6, delay: cIdx * 0.15 },
                    strokeDashoffset: { duration: 1.4, repeat: Infinity, ease: 'linear' },
                  }}
                />
              </g>
            );
          })}

          {/* Architectural Nodes */}
          {nodes.slice(0, 4).map((node, idx) => {
            const pos = positions[idx];
            if (!pos) return null;
            const isSelected = selectedIdx === idx;
            const boxW = 160;
            const boxH = 68;
            const rx = pos.x - boxW / 2;
            const ry = pos.y - boxH / 2;

            return (
              <g
                key={node.id}
                onClick={() => setSelectedIdx(idx)}
                className="cursor-pointer"
              >
                <motion.rect
                  x={rx}
                  y={ry}
                  width={boxW}
                  height={boxH}
                  rx="2"
                  fill={isSelected ? '#172943' : '#101D30'}
                  stroke={isSelected ? '#E0BE6A' : '#2C4163'}
                  strokeWidth={isSelected ? 1.8 : 1.1}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.3, delay: idx * 0.09 }}
                />

                {/* Step Index Tag */}
                <text
                  x={rx + 12}
                  y={ry + 18}
                  fill="#E0BE6A"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                  fontWeight="600"
                >
                  {`0${idx + 1}`}
                </text>

                {/* Active pulse dot */}
                {isSelected && (
                  <motion.circle
                    cx={rx + boxW - 14}
                    cy={ry + 14}
                    r="3.5"
                    fill="#E0BE6A"
                    animate={{ opacity: [0.35, 1, 0.35] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}

                {/* Node Title wrapped inside foreignObject for crisp RTL/LTR rendering */}
                <foreignObject x={rx + 10} y={ry + 24} width={boxW - 20} height={38}>
                  <div
                    dir={lang === 'ar' ? 'rtl' : 'ltr'}
                    className="flex items-center justify-center h-full px-1 text-center"
                  >
                    <span className="text-[11px] leading-snug font-semibold text-[#F6F1E7] line-clamp-2">
                      {node.title}
                    </span>
                  </div>
                </foreignObject>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Mobile Interactive Vertical Pipeline */}
      <div className="sm:hidden space-y-2">
        {nodes.slice(0, 4).map((node, idx) => {
          const isSelected = selectedIdx === idx;
          const Icon = getIcon(diagramId, idx);
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`w-full text-start p-3 border flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#172943] border-[#E0BE6A] text-[#F6F1E7]'
                  : 'bg-[#0F1B2D] border-[#283A56] text-[#CFC6AE]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono-tabular text-xs font-bold text-[#E0BE6A]">
                  0{idx + 1}
                </span>
                <span className="text-xs font-semibold">{node.title}</span>
              </div>
              <Icon className="w-4 h-4 text-[#E0BE6A] shrink-0" />
            </button>
          );
        })}
      </div>

      {/* Interactive Node Detail Drawer */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${diagramId}-${selectedNode.id}-${lang}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
          className="mt-3 p-3.5 bg-[#0F1B2D] border border-[#283A56] flex items-start justify-between gap-3"
        >
          <div>
            <p className="text-xs font-semibold text-[#E0BE6A] mb-1">
              0{selectedIdx + 1} · {selectedNode.title}
            </p>
            <p className="text-xs sm:text-sm text-[#EDE7D6] leading-relaxed">
              {selectedNode.detail}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
