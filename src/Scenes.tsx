import type { CSSProperties, ReactNode } from "react";
import { useOnScreen } from "./motion";

const INK = "#10143a", WHITE = "#fff", CORAL = "#ff6a55", MINT = "#2fd0ab", SKY = "#8fd0ff", LILAC = "#c3b5ff", COBALT = "#2f45ff";
const at = (seconds: number) => ({ animationDelay: `${seconds}s` }) as CSSProperties;

/** Illustration frame. Animations run only while it is on screen. */
function Scene({ label, children }: { label: string; children: ReactNode }) {
  const [ref, onScreen] = useOnScreen<SVGSVGElement>();
  return (
    <svg ref={ref} viewBox="0 0 640 400" role="img" aria-label={label} className={`scene h-auto w-full ${onScreen ? "" : "is-paused"}`} fontFamily="Figtree Variable, sans-serif" fontWeight={600}>
      {children}
    </svg>
  );
}

const Person = ({ x, y, fill }: { x: number; y: number; fill: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-27 40c0-20 11-31 27-31s27 11 27 31z" fill={fill} />
    <circle cy="-9" r="14" fill={fill} />
  </g>
);

function GrievanceScene() {
  const stops = ["Student", "HOD", "Principal", "Hostel admin"];
  const status = ["Submitted", "Reviewed", "Assigned", "Resolved"];
  return (
    <Scene label="A grievance slip travels from a student to the HOD, the Principal and the hostel admin, where it is resolved">
      <path d="M80 250H560" stroke={INK} strokeWidth="5" strokeDasharray="2 14" strokeLinecap="round" />
      {stops.map((name, i) => (
        <g key={name}>
          <circle cx={80 + i * 160} cy="250" r="52" fill={WHITE} />
          <circle cx={80 + i * 160} cy="250" r="52" fill={i === 3 ? MINT : SKY} className="quarter" style={at(i * 2)} />
          <Person x={80 + i * 160} y={244} fill={INK} />
          <text x={80 + i * 160} y="335" textAnchor="middle" fontSize="21" fill={INK}>{name}</text>
        </g>
      ))}
      <g className="slip-trip">
        <g className="slip-hop">
          <path d="M30 62h100v104l-12 9-13-9-12 9-13-9-12 9-13-9-12 9-13-9z" fill={WHITE} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <path d="M46 84h48M46 101h68M46 118h58" stroke={INK} strokeWidth="5" strokeLinecap="round" opacity=".3" />
          <circle cx="112" cy="84" r="7" fill={CORAL} />
          {status.map((word, i) => (
            <text key={word} x="80" y="150" textAnchor="middle" fontSize="17" fill={INK} className={`quarter ${i === 0 ? "still-shown" : ""}`} style={at(i * 2)}>{word}</text>
          ))}
        </g>
      </g>
    </Scene>
  );
}

function PaymentScene() {
  const proofs = [["Payment", "₹4,299 paid"], ["Delivery", "Delivered 12 May"], ["OTP", "Matched at door"], ["Message", "\"Not received\""]];
  return (
    <Scene label="Payment, delivery, OTP and message records slide into one case, a scanner checks them, and one contradiction is flagged for a person to review">
      <rect x="40" y="28" width="330" height="344" rx="20" fill="#1c2257" />
      {proofs.map(([title, detail], i) => (
        <g key={title} className="proof" style={at(i * 0.35)}>
          <rect x="62" y={50 + i * 78} width="286" height="64" rx="12" fill={WHITE} />
          <rect x="76" y={64 + i * 78} width="36" height="36" rx="9" fill={[SKY, MINT, LILAC, CORAL][i]} />
          <text x="128" y={78 + i * 78} fontSize="16" fill={INK} opacity=".65">{title}</text>
          <text x="128" y={100 + i * 78} fontSize="20" fill={INK}>{detail}</text>
        </g>
      ))}
      <g className="scanner"><rect x="40" y="26" width="330" height="5" rx="2" fill={SKY} /><rect x="40" y="31" width="330" height="34" fill={SKY} opacity=".16" /></g>
      <text x="506" y="76" textAnchor="middle" fontSize="20" fill={WHITE}>Evidence score</text>
      <circle cx="506" cy="172" r="68" fill="none" stroke="#2b327a" strokeWidth="16" />
      <g transform="rotate(-90 506 172)"><circle cx="506" cy="172" r="68" fill="none" stroke={MINT} strokeWidth="16" pathLength="100" strokeDasharray="80 100" className="score" /></g>
      <text x="506" y="187" textAnchor="middle" fontSize="44" fontWeight={800} fill={WHITE}>80</text>
      <g className="stamp">
        <rect x="408" y="284" width="196" height="62" rx="12" fill={CORAL} />
        <text x="506" y="323" textAnchor="middle" fontSize="22" fontWeight={800} fill={INK}>Needs review</text>
      </g>
    </Scene>
  );
}

function GenieScene() {
  return (
    <Scene label="A question is typed into a chat, and the reply rises out of a lamp line by line">
      <g className="ask"><rect x="290" y="28" width="310" height="66" rx="22" fill={INK} /><text x="445" y="69" textAnchor="middle" fontSize="22" fill={WHITE}>Explain recursion simply</text></g>
      <g className="reply">
        <path d="M96 128h390a22 22 0 0 1 22 22v104a22 22 0 0 1-22 22H196l-50 34 10-34H96a22 22 0 0 1-22-22V150a22 22 0 0 1 22-22z" fill={WHITE} />
        {["A function that calls itself", "on a smaller problem, until", "the problem is easy to solve."].map((line, i) => (
          <text key={line} x="104" y={170 + i * 36} fontSize="23" fill={INK} className="line-in" style={at(i * 0.45)}>{line}</text>
        ))}
      </g>
      <g transform="translate(40 306)">
        <path d="M8 24c36-4 46 34 92 34 42 0 62-10 70-34H56C42 24 30 14 8 24z" fill={INK} /><path d="M166 30c34-22 50 22 10 22" fill="none" stroke={INK} strokeWidth="9" /><ellipse cx="108" cy="22" rx="28" ry="8" fill={INK} /><circle cx="108" cy="8" r="7" fill={INK} /><path d="M82 64h52" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      </g>
      {[0, 1, 2].map((i) => <circle key={i} cx={88 + i * 24} cy={300 - i * 6} r={6 + i * 2} fill={WHITE} className="puff" style={at(i * 0.5)} />)}
    </Scene>
  );
}

function PolicyScene() {
  return (
    <Scene label="A magnifying glass moves along a shelf of company policies and pulls out the one that answers the question">
      <rect x="40" y="26" width="360" height="62" rx="20" fill={INK} /><text x="220" y="65" textAnchor="middle" fontSize="22" fill={WHITE}>How many leave days do I get?</text>
      {["IT", "Pay", "Leave", "Travel", "Conduct", "Health"].map((name, i) => (
        <g key={name} className={name === "Leave" ? "pick" : undefined}>
          <rect x={52 + i * 92} y="176" width="76" height="160" rx="9" fill={[SKY, WHITE, CORAL, WHITE, LILAC, WHITE][i]} />
          <rect x={64 + i * 92} y="192" width="52" height="8" rx="4" fill={INK} opacity=".2" />
          <text transform={`translate(${98 + i * 92} 318) rotate(-90)`} fontSize="24" fill={INK}>{name}</text>
        </g>
      ))}
      <rect x="32" y="336" width="576" height="16" rx="8" fill={INK} />
      <g className="lens"><circle cx="92" cy="250" r="46" fill={WHITE} fillOpacity=".35" stroke={INK} strokeWidth="10" /><path d="M125 284l34 36" stroke={INK} strokeWidth="15" strokeLinecap="round" /></g>
      <g className="stamp"><rect x="424" y="92" width="180" height="62" rx="20" fill={WHITE} /><text x="514" y="131" textAnchor="middle" fontSize="21" fill={INK}>Found in policy</text></g>
    </Scene>
  );
}

function GatewayScene() {
  const nodes = [[100, 84], [100, 200], [100, 316]];
  return (
    <Scene label="Three hospital gateways send protected updates to one shared model, and patient records stay inside each gateway">
      {nodes.map(([x, y], i) => (
        <g key={y}>
          <path d={`M${x + 64} ${y}L440 200`} stroke={WHITE} strokeWidth="3" opacity=".35" />
          <rect x={x - 68} y={y - 44} width="136" height="88" rx="14" fill={WHITE} />
          <path d={`M${x - 52} ${y}h28l10-22 16 42 12-20h34`} fill="none" stroke={INK} opacity=".14" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
          <path d={`M${x - 52} ${y}h28l10-22 16 42 12-20h34`} fill="none" stroke={[CORAL, MINT, COBALT][i]} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" pathLength="100" className="pulse-line" style={at(i * 0.4)} />
          {[0, 1].map((n) => <circle key={n} cx={x + 72} cy={y} r="9" fill={[CORAL, MINT, SKY][i]} className={`packet packet-${i}`} style={at(i * 0.3 + n * 1.3)} />)}
        </g>
      ))}
      <circle cx="480" cy="200" r="104" fill={WHITE} opacity=".14" className="breathe" />
      <path d="M480 112l74 27v55c0 48-32 78-74 97-42-19-74-49-74-97v-55z" fill={WHITE} />
      <path d="M448 200l23 24 43-48" fill="none" stroke={COBALT} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" pathLength="100" className="tick" />
      <text x="480" y="348" textAnchor="middle" fontSize="21" fill={WHITE}>One shared model</text>
    </Scene>
  );
}

export const SCENES: Record<string, () => ReactNode> = {
  smartgriev: GrievanceScene, "payproof-ai": PaymentScene, "gpt-genie": GenieScene, "hr-assistant": PolicyScene, "iomt-ids": GatewayScene
};

/** Small moving drawings for the "More projects" list. */
export function ProjectIcon({ id }: { id: string }) {
  const line = { fill: "none", stroke: INK, strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  const drawings: Record<string, ReactNode> = {
    "ai-resume-builder": <><rect x="18" y="8" width="44" height="64" rx="5" fill={WHITE} stroke={INK} strokeWidth="4" />{[24, 36, 48, 60].map((y, i) => <path key={y} d={`M28 ${y}h${i % 2 ? 16 : 24}`} {...line} pathLength="100" className="write" style={at(i * 0.3)} />)}</>,
    "ai-mock-interview": <>{[14, 27, 40, 53, 66].map((x, i) => <path key={x} d={`M${x} ${[30, 20, 10, 20, 30][i]}V${[50, 60, 70, 60, 50][i]}`} {...line} strokeWidth={7} className="voice" style={at(i * 0.14)} />)}</>,
    codemorph: <><path d="M28 18L8 40l20 22M52 18l20 22-20 22" {...line} strokeWidth={6} /><path d="M46 20L34 60" {...line} strokeWidth={6} className="flip" /></>,
    "scrc-communication-app": <>{Array.from({ length: 25 }, (_, i) => <circle key={i} cx={12 + (i % 5) * 14} cy={12 + Math.floor(i / 5) * 14} r="5" fill={INK} className="led" style={at(((i % 5) + Math.floor(i / 5)) * 0.14)} />)}</>,
    "pharma-chain": <>{[0, 1, 2].map((i) => <rect key={i} x={6 + i * 22} y="28" width="26" height="24" rx="9" {...line} strokeWidth={5} className="link" style={at(i * 0.25)} />)}</>,
    "railway-gate-control": <><path d="M16 70V34M6 72h68" {...line} strokeWidth={6} /><path d="M16 38h56" {...line} stroke={INK} strokeWidth={8} strokeDasharray="10 9" strokeLinecap="butt" className="gate" /></>
  };
  const [ref, onScreen] = useOnScreen<SVGSVGElement>();
  return <svg ref={ref} viewBox="0 0 80 80" aria-hidden className={`scene h-16 w-16 shrink-0 sm:h-20 sm:w-20 ${onScreen ? "" : "is-paused"}`}>{drawings[id]}</svg>;
}
