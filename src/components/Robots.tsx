// Original warehouse-robot illustrations in GreyOrange colours (orange #ff8400, greys).
// Pure SVG + CSS animation; motion is switched off by the prefers-reduced-motion rule in globals.css.

const O = "#ff8400", O2 = "#e9682c", G = "#575757", G2 = "#7f7f7f", L = "#dcdcdc";

/** Low autonomous carrier robot, optionally carrying a shelf rack or a tote. */
export function Carrier({ load = "rack", className = "" }: { load?: "rack" | "tote" | "none"; className?: string }) {
  return (
    <svg className={`robot ${className}`} viewBox="0 0 96 84" width="96" height="84" aria-hidden>
      {load === "rack" && (
        <g stroke={G2} strokeWidth="2.5" fill="none">
          <path d="M18 54V8M78 54V8" />
          <path d="M18 10h60M18 26h60M18 42h60" />
          <rect x="24" y="13" width="14" height="11" rx="1.5" fill={O} stroke="none" />
          <rect x="42" y="15" width="12" height="9" rx="1.5" fill={L} stroke="none" />
          <rect x="58" y="29" width="15" height="11" rx="1.5" fill={O2} stroke="none" />
          <rect x="26" y="31" width="10" height="9" rx="1.5" fill={L} stroke="none" />
        </g>
      )}
      {load === "tote" && (
        <g>
          <path d="M26 34h44l-4 20H30z" fill={O} />
          <path d="M26 34h44" stroke={O2} strokeWidth="3" />
          <rect x="40" y="40" width="16" height="4" rx="2" fill="#fff" opacity=".7" />
        </g>
      )}
      {/* body */}
      <rect x="8" y="54" width="80" height="18" rx="6" fill={G} />
      <rect x="8" y="54" width="80" height="5" rx="2.5" fill={O} />
      <circle className="robot-led" cx="80" cy="64" r="2.6" fill="#5feae6" />
      <rect x="14" y="63" width="22" height="3" rx="1.5" fill="#fff" opacity=".25" />
      {/* wheels */}
      <g className="robot-wheels">
        <circle cx="24" cy="74" r="6" fill="#32373c" /><circle cx="24" cy="74" r="2" fill={L} />
        <circle cx="72" cy="74" r="6" fill="#32373c" /><circle cx="72" cy="74" r="2" fill={L} />
      </g>
    </svg>
  );
}

/** Small friendly robot face for empty states. */
export function Bot({ className = "" }: { className?: string }) {
  return (
    <svg className={`robot ${className}`} viewBox="0 0 80 88" width="80" height="88" aria-hidden>
      <path d="M40 4v10" stroke={G2} strokeWidth="3" strokeLinecap="round" />
      <circle className="robot-led" cx="40" cy="5" r="4" fill={O} />
      <rect x="10" y="14" width="60" height="44" rx="14" fill={G} />
      <rect x="18" y="24" width="44" height="22" rx="10" fill="#32373c" />
      <circle className="robot-eye" cx="31" cy="35" r="4.5" fill="#5feae6" />
      <circle className="robot-eye" cx="49" cy="35" r="4.5" fill="#5feae6" />
      <rect x="4" y="30" width="6" height="14" rx="3" fill={O} />
      <rect x="70" y="30" width="6" height="14" rx="3" fill={O} />
      <rect x="22" y="62" width="36" height="16" rx="6" fill={G2} />
      <rect x="22" y="62" width="36" height="4" rx="2" fill={O} />
      <circle cx="30" cy="82" r="4.5" fill="#32373c" /><circle cx="50" cy="82" r="4.5" fill="#32373c" />
    </svg>
  );
}

/** Picking arm robot, for larger scenes. */
export function Arm({ className = "" }: { className?: string }) {
  return (
    <svg className={`robot ${className}`} viewBox="0 0 150 150" width="150" height="150" aria-hidden>
      <rect x="40" y="128" width="62" height="14" rx="5" fill={G} />
      <rect x="54" y="112" width="34" height="18" rx="5" fill={G2} />
      <g className="arm-swing">
        <circle cx="71" cy="110" r="10" fill={O} />
        <rect x="64" y="52" width="14" height="60" rx="7" fill={O} transform="rotate(18 71 110)" />
        <g className="arm-fore">
          <circle cx="90" cy="54" r="8" fill={O2} />
          <rect x="84" y="20" width="12" height="38" rx="6" fill={O2} transform="rotate(62 90 54)" />
          <g transform="translate(118 36)">
            <circle r="6" fill={G} />
            <path d="M-6 4v12M6 4v12" stroke={G} strokeWidth="4" strokeLinecap="round" />
            <rect className="arm-box" x="-9" y="16" width="18" height="14" rx="2" fill="#f0a632" />
          </g>
        </g>
      </g>
    </svg>
  );
}

/** A thin lane of robots driving across the page. */
export function RobotLane() {
  return (
    <div className="robot-lane" aria-hidden>
      <div className="lane-floor" />
      <Carrier load="rack" className="drive d1" />
      <Carrier load="tote" className="drive d2" />
      <Carrier load="none" className="drive d3" />
      <Arm className="lane-arm" />
    </div>
  );
}

/** Login-page scene: an arm loading a carrier. */
export function RobotScene() {
  return (
    <div className="robot-scene" aria-hidden>
      <Arm />
      <Carrier load="tote" className="scene-carrier" />
    </div>
  );
}
