import React from "react";

function Logo() {
  return (
    <div className="brand-logo">
      <div className="logo-icon">
        <svg width="46" height="46" viewBox="0 0 46 46">
          <path
            d="M35 11 A17 17 0 1 0 35 35"
            fill="none"
            stroke="#1e5aa8"
            strokeWidth="6"
            strokeLinecap="round"
          />
<path d="M14 23 A9 9 0 0 1 18.5 15.2" fill="none" stroke="#e53935" strokeWidth="3" />
<path d="M18.5 15.2 A9 9 0 0 1 27.5 15.2" fill="none" stroke="#fb8c00" strokeWidth="3" />
<path d="M27.5 15.2 A9 9 0 0 1 32 23" fill="none" stroke="#43a047" strokeWidth="3" />
{/* needle */}
<line x1="23" y1="23" x2="28" y2="17" stroke="#333" strokeWidth="2" strokeLinecap="round" />
<circle cx="23" cy="23" r="2" fill="#333" />
</svg>
</div>
<div className="logo-text">       
<strong>CREDIT SAMADHAAN</strong>
<span>We Fix Credit Score</span>
</div>
</div>  );
}

export default Logo;