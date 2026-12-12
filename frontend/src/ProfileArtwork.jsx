export function BrandMark() {
  return (<svg className="brand-mark" viewBox="0 0 36 36" aria-hidden="true" focusable="false"><rect x="8" y="8" width="20" height="20" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="M12 3V8M18 3V8M24 3V8M12 28V33M18 28V33M24 28V33M3 12H8M3 18H8M3 24H8M28 12H33M28 18H33M28 24H33M15 14L11 18L15 22M21 14L25 18L21 22" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg>);
}

export function CircuitArtwork() {
  return (<svg className="circuit" viewBox="0 0 480 320" aria-hidden="true" focusable="false">
            <defs><pattern id="pcb-grid" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#34515e"/></pattern></defs>
            <rect width="480" height="320" fill="url(#pcb-grid)"/>
            <g className="track"><path d="M28 44H110L164 98H216V112M452 44H372L318 98H264V112M28 248H104L160 192H180M452 248H376L320 192H300M240 20V112M240 208V300M28 144H180M300 144H452"/></g>
            <g><path className="signal" pathLength="1" d="M28 44H110L164 98H216V112"/><path className="signal blue" pathLength="1" d="M452 44H372L318 98H264V112"/><path className="signal blue" pathLength="1" d="M28 248H104L160 192H180"/><path className="signal" pathLength="1" d="M452 248H376L320 192H300"/></g>
            <g className="node"><circle cx="28" cy="44" r="5"/><circle cx="452" cy="44" r="5"/><circle cx="28" cy="248" r="5"/><circle cx="452" cy="248" r="5"/></g>
            <rect x="180" y="112" width="120" height="96" rx="7" fill="#0b151c" stroke="#a5e79c" strokeWidth="2.5"/>
            <rect x="190" y="122" width="100" height="76" rx="2" fill="#192e39" stroke="#628f9f" strokeWidth="1.5"/>
            <g stroke="#8bd9ed" strokeWidth="3"><path d="M196 102V112M216 102V112M240 102V112M264 102V112M284 102V112M196 208V218M216 208V218M240 208V218M264 208V218M284 208V218M170 128H180M170 150H180M170 172H180M170 194H180M300 128H310M300 150H310M300 172H310M300 194H310"/></g>
            <text x="240" y="156" textAnchor="middle" fill="#edf5fa" fontFamily="Consolas,monospace" fontSize="20">C / C++</text>
            <text x="240" y="178" textAnchor="middle" fill="#8bd9ed" fontFamily="Consolas,monospace" fontSize="11">CHIP × WEB</text>
          </svg>);
}
