import React, { useState } from "react";

export default function Circle() {
  const [angle, setAngle] = useState(45);

  
  const centerX = 160;
  const centerY = 200;
  const radius = 120;

  
  const endX = centerX + radius * Math.cos((angle * Math.PI) / 180);
  const endY = centerY - radius * Math.sin((angle * Math.PI) / 180);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center ml-[-950px] bg-gradient-to-br  p-6">
      <h1 className="text-4xl font-bold text-blue-600 mb-6 ">Interactive Protractor</h1>

      <div className="bg-white rounded-xl shadow-lg p-6">
        
        <svg width="320" height="280" viewBox="0 0 320 280" className="mb-4">
         
          <circle
            cx={centerX}
            cy={centerY}
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="2"
          />

          
          <path
            d={`M ${centerX + radius} ${centerY} A ${radius} ${radius} 0 ${
              angle > 180 ? 1 : 0
            } 0 ${endX} ${endY}`}
            fill="rgba(59,130,246,0.08)"
            stroke="rgba(59,130,246,0.3)"
          />

         
          <circle cx={centerX} cy={centerY} r="4" fill="#111827" />

     
          <line
            x1={centerX}
            y1={centerY}
            x2={centerX + radius}
            y2={centerY}
            stroke="#9CA3AF"
            strokeWidth="3"
          />

         
          <line
            x1={centerX}
            y1={centerY}
            x2={endX}
            y2={endY}
            stroke="#2563EB"
            strokeWidth="4"
            strokeLinecap="round"
          />

         
          <text
            x={centerX}
            y={centerY - radius - 20}
            textAnchor="middle"
            fontSize="14"
            fill="#111827"
          >
            Angle: <tspan fontWeight="bold">{angle}°</tspan>
          </text>
        </svg>

       
        <div className="w-full px-6">
          <input
            type="range"
            min="0"
            max="360"
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-600 mt-1">
            <span>0°</span>
            <span>90°</span>
            <span>180°</span>
            <span>270°</span>
            <span>360°</span>
          </div>
        </div>
      </div>
    </div>
  );
}
