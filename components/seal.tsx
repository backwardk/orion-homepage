import { useId } from "react";

/**
 * 「蒋」字姓氏印：传统白文印样式。
 * 朱砂方印，字与内框留白（相当于刻去的部分），边缘用噪声扰动模拟石章钤印的斑驳感。
 */
export function Seal({ size = 28, className }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="蒋">
      <defs>
        <filter id={`rough-${id}`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <mask id={`carve-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
          <rect width="100" height="100" fill="white" />
          {/* 刻去的部分：内框与「蒋」字，留白 */}
          <rect x="9" y="9" width="82" height="82" fill="none" stroke="black" strokeWidth="3.2" />
          <text
            x="50"
            y="51"
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="66"
            fontWeight="900"
            fill="black"
            style={{ fontFamily: "var(--font-noto-serif-sc), 'Songti SC', 'STSong', serif" }}
          >
            蒋
          </text>
        </mask>
      </defs>
      <g filter={`url(#rough-${id})`}>
        <rect x="3" y="3" width="94" height="94" rx="5" fill="var(--red, #b3341d)" mask={`url(#carve-${id})`} />
      </g>
    </svg>
  );
}
