import { useEffect, useState } from "react";
import { Zap } from "lucide-react";

// The preview animates this display. It is an illustration, not meter telemetry.
export function LiveEnergyPoster() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setStep(s => (s + 1) % 7), 1800);
    return () => window.clearInterval(timer);
  }, []);
  const output = [8.4, 8.5, 8.6, 8.5, 8.3, 8.2, 8.3][step];
  return <div className="energy-poster" aria-label="Animated illustration of a complete energy system">
    <div className="output-badge" title="Illustrative output, not a live meter reading">
      <span className="poster-eyebrow"><i /> Solar output today</span>
      <strong>{output.toFixed(1)}<small> kW</small></strong>
      <div className="output-track"><span style={{ width: `${output * 10}%` }} /></div>
    </div>
    <div className="poster-symbol"><Zap size={30} fill="currentColor" /></div>
    <h3>Complete Energy System</h3>
    <p className="poster-subtitle">Solar · Wind · Storage · Electrical</p>
    <svg className="energy-diagram" viewBox="0 0 340 190" role="img" aria-label="Solar connects to a charge controller, battery and inverter">
      <g fill="none" strokeWidth="1.5">
        <path className="energy-flow" d="M102 54 H174 M220 78 V121 H245 M60 78 V120" stroke="#21d3a0" />
        <path className="energy-flow energy-flow-gold" d="M102 145 H245" stroke="#f5b51b" />
        <rect x="17" y="22" width="87" height="57" rx="9" stroke="#21d3a0" fill="#21d3a010" />
        <path d="M60 30 V71 M38 40 H82 M38 52 H82 M38 64 H82" stroke="#21d3a0" />
        <rect x="172" y="22" width="87" height="57" rx="9" stroke="#21d3a0" fill="#21d3a010" />
        <rect x="17" y="120" width="87" height="46" rx="9" stroke="#f5b51b" fill="#f5b51b10" />
        <rect x="237" y="120" width="87" height="46" rx="9" stroke="#21d3a0" fill="#21d3a010" />
      </g>
      <g textAnchor="middle" fontSize="11" fontWeight="700" fill="#9af2d1">
        <text x="60" y="95">Solar</text>
        <text x="215" y="46">Charge</text><text x="215" y="59">Controller</text>
        <text x="215" y="95">MPPT</text>
        <text x="280" y="147">Inverter</text><text x="280" y="182">240V AC</text>
      </g>
      <g textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffd052">
        <text x="60" y="147">Battery</text><text x="60" y="182">200Ah</text>
      </g>
    </svg>
  </div>;
}
