import katex from 'katex';
import { useState } from 'react';
import { api } from './api.js';
import { parseNotebookTable } from './notebook-table.js';
import { parseNotebookText } from './notebook-text.js';
import { localizeNotebookBlocks, localizeNotebookText } from './note-reader.js';

function MathExpression({ latex }) {
  let html;
  try {
    html = katex.renderToString(latex || '', { throwOnError: false, displayMode: true, output: 'html' });
  } catch {
    html = '';
  }
  return <div className="formula-math" dangerouslySetInnerHTML={{ __html: html }} />;
}

function SetDiagram() {
  return (
    <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Two overlapping sets inside a universal set">
      <rect x="14" y="12" width="402" height="192" rx="4" fill="#fffef8" stroke="#262626" strokeWidth="2" />
      <text x="28" y="37" fontSize="18" fontFamily="Kalam, cursive">U</text>
      <circle cx="176" cy="112" r="67" fill="#7cb6ed" fillOpacity=".32" stroke="#2868a8" strokeWidth="3" />
      <circle cx="254" cy="112" r="67" fill="#7ac58e" fillOpacity=".28" stroke="#258249" strokeWidth="3" />
      <text x="137" y="119" fontSize="22" fontFamily="Kalam, cursive">A</text>
      <text x="277" y="119" fontSize="22" fontFamily="Kalam, cursive">B</text>
      <text x="215" y="119" textAnchor="middle" fontSize="13" fill="#263238">A ∩ B</text>
      <text x="43" y="184" fontSize="14" fontFamily="Kalam, cursive">A ∪ B shades both circles</text>
    </svg>
  );
}

function MappingDiagram() {
  return (
    <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Function mapping from domain A to codomain B">
      <rect x="36" y="34" width="115" height="152" rx="48" fill="#eef6ff" stroke="#2868a8" strokeWidth="2" />
      <rect x="279" y="34" width="115" height="152" rx="48" fill="#eff9ef" stroke="#258249" strokeWidth="2" />
      <text x="92" y="26" textAnchor="middle" fontSize="16" fontFamily="Kalam, cursive">Domain A</text>
      <text x="336" y="26" textAnchor="middle" fontSize="16" fontFamily="Kalam, cursive">Codomain B</text>
      {[['a₁', 67], ['a₂', 110], ['a₃', 153]].map(([label, y]) => <text key={label} x="93" y={y} textAnchor="middle" fontSize="18" fontFamily="Kalam, cursive">{label}</text>)}
      {[['b₁', 67], ['b₂', 110], ['b₃', 153]].map(([label, y]) => <text key={label} x="337" y={y} textAnchor="middle" fontSize="18" fontFamily="Kalam, cursive">{label}</text>)}
      <g fill="none" stroke="#56815c" strokeWidth="2" markerEnd="url(#arrow)">
        <defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6" fill="#56815c" /></marker></defs>
        <path d="M108 64 C175 51, 228 51, 319 64" /><path d="M108 107 C175 90, 228 90, 319 107" /><path d="M108 150 C175 166, 228 166, 319 150" />
      </g>
    </svg>
  );
}

function VectorDiagram() {
  return (
    <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Vector addition shown head to tail">
      <defs><marker id="vector-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8" fill="#2868a8" /></marker></defs>
      <path d="M48 184 H390 M72 205 V24" stroke="#8590a1" strokeWidth="1.5" />
      <path d="M72 184 L188 112 M188 112 L305 57 M72 184 L305 57" fill="none" stroke="#2868a8" strokeWidth="3" markerEnd="url(#vector-arrow)" />
      <path d="M72 184 L305 57" fill="none" stroke="#258249" strokeWidth="2" strokeDasharray="6 5" />
      <text x="129" y="130" fill="#245f9d" fontSize="16">A</text>
      <text x="247" y="71" fill="#245f9d" fontSize="16">B</text>
      <text x="180" y="91" fill="#258249" fontSize="16">A + B</text>
      <text x="392" y="188" fill="#555" fontSize="13">x</text>
      <text x="78" y="24" fill="#555" fontSize="13">y</text>
      <circle cx="72" cy="184" r="3" fill="#262626" />
    </svg>
  );
}

function CurveDiagram() {
  return (
    <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Parabola with a horizontal tangent at its vertex">
      <path d="M38 174 H398 M215 198 V20" stroke="#8590a1" strokeWidth="1.5" />
      <path d="M80 28 Q215 320 350 28" fill="none" stroke="#2868a8" strokeWidth="3" />
      <circle cx="215" cy="174" r="4" fill="#d45d5d" />
      <path d="M162 174 H268" stroke="#258249" strokeWidth="2" strokeDasharray="5 4" />
      <text x="273" y="168" fill="#258249" fontSize="14">tangent</text>
      <text x="220" y="36" fill="#555" fontSize="13">y</text>
      <text x="388" y="106" fill="#555" fontSize="13">x</text>
      <text x="222" y="192" fill="#a33e3e" fontSize="12">vertex</text>
    </svg>
  );
}

function WaveDiagram() {
  return (
    <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Progressive sinusoidal wave with wavelength marked">
      <path d="M28 112 H402 M42 190 V26" stroke="#8590a1" strokeWidth="1.5" />
      <path d="M42 112 C65 112 65 48 88 48 S111 176 134 176 S157 48 180 48 S203 176 226 176 S249 48 272 48 S295 176 318 176 S341 48 364 48 S387 112 402 112" fill="none" stroke="#2868a8" strokeWidth="3" />
      <path d="M88 34 V24 M88 28 H180 M180 24 V34" stroke="#258249" strokeWidth="2" />
      <text x="129" y="21" fill="#258249" fontSize="15">λ</text>
      <text x="386" y="104" fill="#555" fontSize="13">x</text>
      <text x="48" y="30" fill="#555" fontSize="13">y</text>
    </svg>
  );
}

function SequenceDiagram() {
  const convergencePoints = Array.from({ length: 8 }, (_, index) => {
    const n = index + 1;
    return [72 + index * 39, 110 - 68 / n];
  });
  const alternatingPoints = Array.from({ length: 8 }, (_, index) => {
    const n = index + 1;
    return [72 + index * 39, 110 + 48 * ((n % 2 ? -1 : 1) / n)];
  });
  const path = (points) => points.map(([x, y], index) => `${index ? 'L' : 'M'}${x} ${y}`).join(' ');
  return (
    <svg className="venn-diagram sequence-diagram" viewBox="0 0 430 220" role="img" aria-label="Discrete sequence plots showing 1 over n and alternating negative one to n over n tending to zero">
      <path d="M45 110 H390 M62 25 V192" stroke="#8590a1" strokeWidth="1.5" />
      <path d="M62 110 H390" stroke="#98a3b2" strokeDasharray="4 4" strokeWidth="1" />
      <path d={path(convergencePoints)} fill="none" stroke="#2868a8" strokeDasharray="4 4" strokeWidth="1.5" />
      <path d={path(alternatingPoints)} fill="none" stroke="#c26b48" strokeDasharray="4 4" strokeWidth="1.5" />
      {convergencePoints.map(([x, y], index) => <circle key={`positive-${index}`} cx={x} cy={y} r="4" fill="#2868a8" />)}
      {alternatingPoints.map(([x, y], index) => <circle key={`alternating-${index}`} cx={x} cy={y} r="4" fill="#c26b48" />)}
      <text x="395" y="115" fill="#555" fontSize="13">n</text>
      <text x="68" y="28" fill="#555" fontSize="13">aₙ</text>
      <text x="315" y="45" fill="#2868a8" fontSize="12">1/n</text>
      <text x="258" y="177" fill="#a24e35" fontSize="12">(−1)ⁿ/n</text>
      <text x="366" y="103" fill="#68717c" fontSize="11">0</text>
    </svg>
  );
}

function ChapterDiagram({ kind }) {
  const axes = <path d="M36 184 H394 M62 202 V24" stroke="#8590a1" strokeWidth="1.5" />;
  if (kind === 'taylor') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Function curve and local Taylor approximation near the expansion point">
      {axes}
      <path d="M76 164 C145 149 181 94 220 70 S315 71 365 37" fill="none" stroke="#2868a8" strokeWidth="3" />
      <path d="M132 131 Q220 80 308 61" fill="none" stroke="#258249" strokeWidth="2.5" strokeDasharray="6 4" />
      <path d="M220 184 V56" stroke="#c26b48" strokeDasharray="4 4" />
      <circle cx="220" cy="70" r="4" fill="#c26b48" />
      <text x="226" y="174" fill="#a24e35" fontSize="13">a</text><text x="300" y="47" fill="#2868a8" fontSize="13">f(x)</text>
      <text x="128" y="119" fill="#258249" fontSize="13">Pₙ(x)</text>
    </svg>;
  }
  if (kind === 'definite-integral') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Area under a curve between the limits a and b">
      {axes}
      <path d="M104 174 C143 154 165 82 214 61 S291 76 331 35 L331 184 L104 184 Z" fill="#7ac58e" fillOpacity=".28" />
      <path d="M76 183 C132 157 166 75 214 61 S292 79 370 31" fill="none" stroke="#2868a8" strokeWidth="3" />
      <path d="M104 184 V164 M331 184 V55" stroke="#c26b48" strokeDasharray="4 4" />
      <text x="99" y="204" fill="#555" fontSize="13">a</text><text x="328" y="204" fill="#555" fontSize="13">b</text>
      <text x="212" y="148" fill="#258249" fontSize="15">signed area</text>
    </svg>;
  }
  if (kind === 'improper-integral') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Decreasing one over x squared tail with a finite shaded area">
      {axes}
      <path d="M88 46 C122 94 147 133 184 151 C235 174 294 178 370 179 L370 184 L88 184 Z" fill="#7ac58e" fillOpacity=".28" />
      <path d="M88 46 C122 94 147 133 184 151 C235 174 294 178 370 179" fill="none" stroke="#2868a8" strokeWidth="3" />
      <path d="M370 178 V30" stroke="#c26b48" strokeDasharray="4 4" />
      <text x="94" y="36" fill="#2868a8" fontSize="14">1/x²</text><text x="365" y="202" fill="#a24e35" fontSize="13">R → ∞</text>
      <text x="233" y="146" fill="#258249" fontSize="13">finite tail area</text>
    </svg>;
  }
  if (kind === 'double-integral') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Surface above a planar integration region">
      <path d="M71 178 L237 178 L350 120 L184 120 Z" fill="#7cb6ed" fillOpacity=".2" stroke="#2868a8" strokeWidth="2" />
      <path d="M71 178 L132 70 L350 120 M132 70 L297 70 L350 120 M132 70 L184 120" fill="none" stroke="#2868a8" strokeWidth="2.5" />
      <path d="M127 151 L184 109 M169 164 L226 122 M211 178 L268 136 M109 139 L273 139 M94 163 L258 163" fill="none" stroke="#258249" strokeWidth="1.3" strokeDasharray="4 3" />
      <text x="211" y="56" fill="#2868a8" fontSize="15">z = f(x,y)</text>
      <text x="102" y="202" fill="#555" fontSize="13">region R</text>
      <text x="359" y="124" fill="#555" fontSize="13">x</text><text x="124" y="64" fill="#555" fontSize="13">z</text>
    </svg>;
  }
  if (kind === 'vector-calculus') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Outward vector field around a source with a loop indicating circulation">
      <circle cx="215" cy="112" r="42" fill="#f3a18a" fillOpacity=".15" stroke="#c26b48" strokeWidth="1.5" strokeDasharray="5 4" />
      {[[215,42,215,18],[215,182,215,206],[125,112,98,112],[305,112,332,112],[151,48,132,29],[279,48,298,29],[151,176,132,195],[279,176,298,195]].map(([x1,y1,x2,y2],i)=><g key={i}><path d={`M${x1} ${y1} L${x2} ${y2}`} stroke="#2868a8" strokeWidth="2.5" /><path d={`M${x2-4} ${y2-2} L${x2} ${y2} L${x2-2} ${y2-6}`} fill="none" stroke="#2868a8" strokeWidth="2" /></g>)}
      <path d="M181 112 A34 34 0 1 1 198 142" fill="none" stroke="#258249" strokeWidth="2.5" />
      <path d="M195 137 L198 142 L192 143" fill="none" stroke="#258249" strokeWidth="2.5" />
      <circle cx="215" cy="112" r="5" fill="#c26b48" />
      <text x="224" y="106" fill="#a24e35" fontSize="13">source</text>
      <text x="33" y="207" fill="#2868a8" fontSize="13">divergence</text><text x="310" y="207" fill="#258249" fontSize="13">circulation</text>
    </svg>;
  }
  if (kind === 'coordinates') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Cartesian axes and radial spherical coordinates to a point">
      <path d="M68 178 H373 M68 178 V27 M68 178 L34 205" stroke="#8590a1" strokeWidth="2" />
      <path d="M68 178 L286 62" stroke="#2868a8" strokeWidth="3" />
      <path d="M68 178 L286 178 M286 178 V62" stroke="#258249" strokeWidth="1.5" strokeDasharray="5 4" />
      <path d="M111 178 A43 43 0 0 0 106 158" fill="none" stroke="#c26b48" strokeWidth="2" />
      <circle cx="286" cy="62" r="5" fill="#c26b48" />
      <text x="375" y="183" fill="#555" fontSize="13">x</text><text x="61" y="22" fill="#555" fontSize="13">z</text>
      <text x="290" y="58" fill="#a24e35" fontSize="13">P(r,θ,φ)</text><text x="112" y="162" fill="#a24e35" fontSize="13">θ</text>
    </svg>;
  }
  if (kind === 'tensor') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="A tensor maps an input vector to an output vector in a changed basis">
      <path d="M42 177 H180 M55 192 V45 M245 177 H390 M258 192 V45" stroke="#8590a1" strokeWidth="1.5" />
      <path d="M75 155 L155 102 M75 155 L159 155 M75 155 L155 102" stroke="#2868a8" strokeWidth="3" />
      <path d="M274 155 L365 76 M274 155 L360 120" stroke="#258249" strokeWidth="3" />
      <path d="M177 108 H242" stroke="#c26b48" strokeWidth="2" strokeDasharray="5 4" />
      <text x="112" y="89" fill="#2868a8" fontSize="13">v</text><text x="326" y="70" fill="#258249" fontSize="13">T v</text>
      <text x="195" y="98" fill="#a24e35" fontSize="13">T</text><text x="78" y="37" fill="#555" fontSize="12">basis 1</text>
      <text x="279" y="37" fill="#555" fontSize="12">basis 2</text>
    </svg>;
  }
  if (kind === 'center-of-mass') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Two masses and their mass-weighted center of mass on a line">
      <path d="M54 144 H378" stroke="#8590a1" strokeWidth="2" />
      <circle cx="112" cy="144" r="21" fill="#7cb6ed" stroke="#2868a8" strokeWidth="2" />
      <circle cx="326" cy="144" r="34" fill="#7ac58e" stroke="#258249" strokeWidth="2" />
      <circle cx="241" cy="144" r="6" fill="#c26b48" />
      <path d="M112 98 V184 M326 98 V184 M241 105 V184" stroke="#8590a1" strokeDasharray="4 4" />
      <text x="102" y="96" fill="#2868a8" fontSize="14">m₁</text><text x="316" y="96" fill="#258249" fontSize="14">m₂</text>
      <text x="213" y="100" fill="#a24e35" fontSize="13">rCM</text>
      <text x="54" y="207" fill="#555" fontSize="13">rCM = (m₁r₁ + m₂r₂)/(m₁ + m₂)</text>
    </svg>;
  }
  if (kind === 'rigid-body') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Rigid disk rotating about a fixed axis under applied torque">
      <circle cx="213" cy="112" r="68" fill="#7cb6ed" fillOpacity=".18" stroke="#2868a8" strokeWidth="3" />
      <circle cx="213" cy="112" r="6" fill="#343849" />
      <path d="M213 112 L267 69" stroke="#258249" strokeWidth="3" />
      <path d="M289 112 A76 76 0 0 0 171 51" fill="none" stroke="#c26b48" strokeWidth="3" />
      <path d="M167 54 L171 51 L173 58" fill="none" stroke="#c26b48" strokeWidth="3" />
      <path d="M213 36 V188" stroke="#8590a1" strokeDasharray="4 4" />
      <text x="273" y="68" fill="#258249" fontSize="14">r</text><text x="113" y="56" fill="#a24e35" fontSize="14">τ = Iα</text>
      <text x="219" y="205" fill="#555" fontSize="13">fixed rotation axis</text>
    </svg>;
  }
  return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Elliptical planetary orbit with the attracting body at one focus">
    <ellipse cx="215" cy="112" rx="157" ry="70" fill="#7cb6ed" fillOpacity=".12" stroke="#2868a8" strokeWidth="3" />
    <circle cx="159" cy="112" r="12" fill="#f0bd62" stroke="#c26b48" strokeWidth="2" />
    <circle cx="350" cy="68" r="7" fill="#258249" />
    <path d="M159 112 H350" stroke="#c26b48" strokeWidth="1.5" strokeDasharray="5 4" />
    <path d="M271 55 A65 65 0 0 1 298 97" fill="none" stroke="#258249" strokeWidth="2" />
    <text x="136" y="144" fill="#a24e35" fontSize="13">focus</text><text x="337" y="54" fill="#258249" fontSize="13">planet</text>
    <text x="267" y="128" fill="#555" fontSize="13">r</text><text x="273" y="47" fill="#258249" fontSize="12">equal areas</text>
  </svg>;
}

function ChemistryDiagram({ kind }) {
  const labelStyle = { fill: '#343849', fontSize: 18, fontFamily: 'Noto Sans Devanagari, sans-serif' };
  if (kind === 'molecular polarity') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Bond dipole in HCl points toward chlorine">
      <text x="105" y="115" textAnchor="middle" style={labelStyle}>H δ⁺</text><text x="315" y="115" textAnchor="middle" style={labelStyle}>Cl δ⁻</text>
      <path d="M153 106 H260" stroke="#2868a8" strokeWidth="3" markerEnd="url(#polarity-arrow)" />
      <defs><marker id="polarity-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L8,4.5 L0,9 Z" fill="#2868a8" /></marker></defs>
      <text x="210" y="83" textAnchor="middle" fill="#258249" fontSize="16">bond dipole μ</text>
      <text x="215" y="168" textAnchor="middle" fill="#555" fontSize="14">vector direction toward the more electronegative atom</text>
    </svg>;
  }
  if (kind === 'periodic properties') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Periodic trends: effective nuclear charge increases across and atomic radius increases down">
      <rect x="95" y="50" width="240" height="122" rx="4" fill="#f7f8fc" stroke="#63708a" strokeWidth="2" />
      {[1, 2, 3, 4].map((col) => <path key={`v${col}`} d={`M${95 + col * 48} 50 V172`} stroke="#b9c1cf" />)}
      {[1, 2].map((row) => <path key={`h${row}`} d={`M95 ${50 + row * 40} H335`} stroke="#b9c1cf" />)}
      <path d="M115 82 H304" stroke="#2868a8" strokeWidth="3" markerEnd="url(#trend-arrow)" />
      <path d="M124 72 V151" stroke="#c26b48" strokeWidth="3" markerEnd="url(#trend-arrow)" />
      <defs><marker id="trend-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="context-stroke" /></marker></defs>
      <text x="213" y="39" textAnchor="middle" fill="#245f9d" fontSize="14">Zeff generally increases →</text>
      <text x="83" y="157" textAnchor="end" fill="#a24e35" fontSize="13">radius ↑</text>
      <text x="215" y="196" textAnchor="middle" fill="#555" fontSize="13">schematic periodic table</text>
    </svg>;
  }
  if (kind === 'organic electron displacement') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Allyl cation resonance delocalizes positive charge">
      <text x="215" y="42" textAnchor="middle" style={labelStyle}>Allyl cation</text>
      <text x="95" y="112" textAnchor="middle" style={labelStyle}>CH₂</text><text x="215" y="112" textAnchor="middle" style={labelStyle}>CH</text><text x="335" y="112" textAnchor="middle" style={labelStyle}>CH₂⁺</text>
      <path d="M132 104 H178 M251 104 H297" stroke="#343849" strokeWidth="3" />
      <path d="M137 96 H174" stroke="#2868a8" strokeWidth="2" />
      <path d="M292 160 H138" stroke="#258249" strokeWidth="2" markerEnd="url(#res-arrow)" />
      <defs><marker id="res-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#258249" /></marker></defs>
      <text x="215" y="184" textAnchor="middle" fill="#555" fontSize="14">π-electron movement; atom positions stay fixed</text>
    </svg>;
  }
  if (kind === 'reaction mechanism') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Reaction coordinate with activation energy and transition state">
      <path d="M60 178 V35 M60 178 H390" stroke="#737789" strokeWidth="2" />
      <path d="M75 160 C130 157 135 55 215 52 C288 51 272 143 375 145" fill="none" stroke="#2868a8" strokeWidth="3" />
      <path d="M215 52 V155" stroke="#c26b48" strokeWidth="2" strokeDasharray="5 5" />
      <text x="215" y="38" textAnchor="middle" fill="#a24e35" fontSize="14">transition state</text>
      <text x="117" y="174" fill="#555" fontSize="13">reactants</text><text x="325" y="169" fill="#555" fontSize="13">products</text>
      <text x="38" y="108" transform="rotate(-90 38 108)" textAnchor="middle" fill="#555" fontSize="13">energy</text>
      <text x="224" y="201" textAnchor="middle" fill="#555" fontSize="13">reaction coordinate</text>
    </svg>;
  }
  if (kind === 'stereochemistry') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Fischer projection and cyclohexane chair axial and equatorial positions">
      <text x="105" y="34" textAnchor="middle" style={labelStyle}>Fischer</text>
      <path d="M105 54 V171 M52 112 H158" stroke="#343849" strokeWidth="3" />
      <text x="105" y="49" textAnchor="middle" fill="#555" fontSize="13">away</text><text x="105" y="198" textAnchor="middle" fill="#555" fontSize="13">horizontal: toward</text>
      <text x="305" y="34" textAnchor="middle" style={labelStyle}>Chair</text>
      <path d="M210 130 L250 88 L290 112 L330 72 L370 104" fill="none" stroke="#2868a8" strokeWidth="3" />
      <path d="M250 88 V54 M290 112 V151 M330 72 V41 M370 104 V143" stroke="#c26b48" strokeWidth="2" />
      <path d="M250 88 L227 57 M290 112 L314 145 M330 72 L350 41 M370 104 L393 134" stroke="#258249" strokeWidth="2" strokeDasharray="4 4" />
      <text x="302" y="187" textAnchor="middle" fill="#555" fontSize="13">axial (solid) / equatorial (dashed)</text>
    </svg>;
  }
  if (kind === 'computer system') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Computer input, CPU, memory and output blocks">
      {[[26, 'Input'], [126, 'Storage'], [226, 'CPU'], [326, 'Output']].map(([x, label]) => <g key={label}>
        <rect x={x} y="78" width="78" height="58" rx="6" fill="#eef6ff" stroke="#2868a8" strokeWidth="2" />
        <text x={Number(x) + 39} y="112" textAnchor="middle" fill="#343849" fontSize="14">{label}</text>
      </g>)}
      <path d="M104 107 H122 M204 107 H222 M304 107 H322" stroke="#258249" strokeWidth="2" markerEnd="url(#computer-arrow)" />
      <defs><marker id="computer-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#258249" /></marker></defs>
      <text x="265" y="153" textAnchor="middle" fill="#555" fontSize="12">Control Unit + ALU</text>
      <text x="215" y="190" textAnchor="middle" fill="#555" fontSize="14">data and instruction flow</text>
    </svg>;
  }
  if (kind === 'chemistry graph') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Straight-line calibration graph with slope triangle">
      <path d="M58 176 V38 M58 176 H377" stroke="#737789" strokeWidth="2" />
      <path d="M75 158 L348 59" stroke="#2868a8" strokeWidth="3" />
      <path d="M150 131 V102 H230" fill="none" stroke="#c26b48" strokeWidth="2" strokeDasharray="5 4" />
      <text x="190" y="96" textAnchor="middle" fill="#a24e35" fontSize="14">Δy / Δx</text>
      <text x="218" y="202" textAnchor="middle" fill="#555" fontSize="14">concentration</text>
      <text x="24" y="105" transform="rotate(-90 24 105)" textAnchor="middle" fill="#555" fontSize="14">signal</text>
    </svg>;
  }
  if (kind === 'lab workflow') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Laboratory workflow from measured sample to reported result">
      {[[20, 'Sample'], [120, 'Aliquot'], [220, 'Analysis'], [320, 'Result']].map(([x, label]) => <g key={label}>
        <rect x={x} y="78" width="82" height="56" rx="6" fill="#f5f8ee" stroke="#258249" strokeWidth="2" />
        <text x={Number(x) + 41} y="112" textAnchor="middle" fill="#343849" fontSize="14">{label}</text>
      </g>)}
      <path d="M103 106 H117 M203 106 H217 M303 106 H317" stroke="#2868a8" strokeWidth="2" markerEnd="url(#lab-arrow)" />
      <defs><marker id="lab-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L7,4 L0,8 Z" fill="#2868a8" /></marker></defs>
      <text x="215" y="174" textAnchor="middle" fill="#555" fontSize="13">record readings, units and method controls</text>
    </svg>;
  }
  if (kind === 'bond length') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Bond length is measured between the nuclei of two bonded atoms">
      <circle cx="105" cy="105" r="37" fill="#eaf3ff" stroke="#2868a8" strokeWidth="2" />
      <circle cx="325" cy="105" r="37" fill="#eaf3ff" stroke="#2868a8" strokeWidth="2" />
      <text x="105" y="112" textAnchor="middle" style={labelStyle}>A</text>
      <text x="325" y="112" textAnchor="middle" style={labelStyle}>B</text>
      <circle cx="105" cy="105" r="4" fill="#222" /><circle cx="325" cy="105" r="4" fill="#222" />
      <path d="M105 155 H325 M105 149 V161 M325 149 V161" stroke="#258249" strokeWidth="2" />
      <text x="215" y="184" textAnchor="middle" fill="#258249" fontSize="16">equilibrium bond length rₑ (nucleus to nucleus)</text>
    </svg>;
  }
  if (kind === 'fish-hook') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Two single-electron arrows show homolytic cleavage of a bromine-bromine bond">
      <text x="90" y="122" textAnchor="middle" style={labelStyle}>Br</text><text x="340" y="122" textAnchor="middle" style={labelStyle}>Br</text>
      <path d="M119 112 H311" stroke="#343849" strokeWidth="3" /><text x="215" y="99" textAnchor="middle" fill="#555" fontSize="13">shared pair</text>
      <path d="M210 105 Q160 38 116 86" fill="none" stroke="#c26b48" strokeWidth="2.5" />
      <path d="M116 86 l13 -3 -7 12 Z" fill="#c26b48" />
      <path d="M220 105 Q270 38 314 86" fill="none" stroke="#c26b48" strokeWidth="2.5" />
      <path d="M314 86 l-13 -3 7 12 Z" fill="#c26b48" />
      <text x="91" y="170" textAnchor="middle" fill="#555" fontSize="14">Br·</text><text x="340" y="170" textAnchor="middle" fill="#555" fontSize="14">·Br</text>
    </svg>;
  }
  if (kind === 'carbene') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Simplified nonbonding electron occupancy in singlet and triplet carbene states">
      <text x="115" y="37" textAnchor="middle" style={labelStyle}>Singlet</text><text x="315" y="37" textAnchor="middle" style={labelStyle}>Triplet</text>
      {[75, 145, 275, 345].map((x) => <rect key={x} x={x} y="93" width="54" height="48" rx="4" fill="#f7f8fc" stroke="#63708a" strokeWidth="2" />)}
      <text x="102" y="125" textAnchor="middle" fill="#2868a8" fontSize="22">↑↓</text><text x="172" y="125" textAnchor="middle" fill="#999" fontSize="20">empty</text>
      <text x="302" y="125" textAnchor="middle" fill="#2868a8" fontSize="22">↑</text><text x="372" y="125" textAnchor="middle" fill="#2868a8" fontSize="22">↑</text>
      <text x="215" y="183" textAnchor="middle" fill="#626779" fontSize="14">schematic nonbonding orbitals</text>
    </svg>;
  }
  if (kind === 'hydrogen bond') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Intermolecular hydrogen bond between water molecules">
      <text x="54" y="116" style={labelStyle}>O</text><text x="151" y="116" style={labelStyle}>H</text>
      <path d="M80 109 H137" stroke="#343849" strokeWidth="3" />
      <path d="M177 109 H244" stroke="#c26b48" strokeWidth="2.5" strokeDasharray="5 6" />
      <text x="260" y="116" style={labelStyle}>O</text><text x="354" y="116" style={labelStyle}>H</text>
      <path d="M287 109 H338" stroke="#343849" strokeWidth="3" />
      <text x="210" y="83" textAnchor="middle" fill="#c26b48" fontSize="14">hydrogen bond</text>
      <text x="75" y="148" fill="#737789" fontSize="13">H₂O</text><text x="282" y="148" fill="#737789" fontSize="13">H₂O</text>
    </svg>;
  }
  if (kind === 'r/s') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Fischer projection used for the R and S worked example">
      <path d="M215 44 V177 M112 110 H318" stroke="#343849" strokeWidth="3" />
      <circle cx="215" cy="110" r="6" fill="#343849" />
      <text x="215" y="32" textAnchor="middle" style={labelStyle}>OH (1)</text>
      <text x="215" y="207" textAnchor="middle" style={labelStyle}>ethyl (2)</text>
      <text x="92" y="117" textAnchor="end" style={labelStyle}>CH₃ (3)</text>
      <text x="338" y="117" style={labelStyle}>H (4)</text>
      <text x="215" y="75" textAnchor="middle" fill="#8a6a4e" fontSize="13">vertical: away</text>
      <text x="215" y="139" textAnchor="middle" fill="#8a6a4e" fontSize="13">horizontal: toward</text>
    </svg>;
  }
  if (kind === 'molecular orbital') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Constructive and destructive overlap form bonding and antibonding molecular orbitals">
      <text x="110" y="35" textAnchor="middle" style={labelStyle}>Bonding (in phase)</text><text x="322" y="35" textAnchor="middle" style={labelStyle}>Antibonding (out of phase)</text>
      <circle cx="89" cy="105" r="39" fill="#7cb6ed" fillOpacity=".52" stroke="#2868a8" strokeWidth="2" />
      <circle cx="132" cy="105" r="39" fill="#7cb6ed" fillOpacity=".52" stroke="#2868a8" strokeWidth="2" />
      <text x="89" y="112" textAnchor="middle" fill="#245f9d" fontSize="20">+</text><text x="132" y="112" textAnchor="middle" fill="#245f9d" fontSize="20">+</text>
      <circle cx="299" cy="105" r="39" fill="#7cb6ed" fillOpacity=".52" stroke="#2868a8" strokeWidth="2" />
      <circle cx="342" cy="105" r="39" fill="#f3a18a" fillOpacity=".44" stroke="#c26b48" strokeWidth="2" />
      <text x="299" y="112" textAnchor="middle" fill="#245f9d" fontSize="20">+</text><text x="342" y="112" textAnchor="middle" fill="#a24e35" fontSize="20">−</text>
      <path d="M320 58 V152" stroke="#c26b48" strokeDasharray="4 4" strokeWidth="2" />
      <text x="110" y="175" textAnchor="middle" fill="#555" fontSize="13">electron density between nuclei</text>
      <text x="322" y="175" textAnchor="middle" fill="#555" fontSize="13">node between nuclei</text>
    </svg>;
  }
  if (kind === 'hybridisation') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Linear sp, trigonal planar sp2, and tetrahedral sp3 hybrid orbital geometries">
      <path d="M68 113 H175" stroke="#2868a8" strokeWidth="3" /><circle cx="121" cy="113" r="5" fill="#343849" />
      <text x="121" y="65" textAnchor="middle" style={labelStyle}>sp</text><text x="121" y="157" textAnchor="middle" fill="#555" fontSize="14">linear</text>
      <path d="M285 112 L247 73 M285 112 L329 112 M285 112 L263 157" stroke="#258249" strokeWidth="3" /><circle cx="285" cy="112" r="5" fill="#343849" />
      <text x="285" y="48" textAnchor="middle" style={labelStyle}>sp²</text><text x="285" y="184" textAnchor="middle" fill="#555" fontSize="14">trigonal planar</text>
      <text x="390" y="65" textAnchor="middle" style={labelStyle}>sp³</text>
      <circle cx="389" cy="113" r="5" fill="#343849" />
      <path d="M389 113 L374 87 M389 113 L408 94 M389 113 L370 137 M389 113 L410 137" stroke="#c26b48" strokeWidth="2.5" />
      <text x="389" y="184" textAnchor="middle" fill="#555" fontSize="13">tetrahedral</text>
    </svg>;
  }
  if (kind === 'carbanion') {
    return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Trigonal-pyramidal methyl carbanion with a lone pair">
      <text x="215" y="113" textAnchor="middle" style={labelStyle}>C⁻</text>
      <path d="M205 94 L143 58 M225 94 L287 58 M215 122 V177" stroke="#2868a8" strokeWidth="3" />
      <text x="131" y="54" textAnchor="middle" style={labelStyle}>H</text><text x="299" y="54" textAnchor="middle" style={labelStyle}>H</text><text x="215" y="201" textAnchor="middle" style={labelStyle}>H</text>
      <text x="215" y="56" textAnchor="middle" fill="#c26b48" fontSize="18">••</text>
      <text x="215" y="35" textAnchor="middle" fill="#c26b48" fontSize="13">lone pair</text>
    </svg>;
  }
  return <svg className="venn-diagram" viewBox="0 0 430 220" role="img" aria-label="Staggered and eclipsed Newman projections of ethane">
    <text x="112" y="34" textAnchor="middle" style={labelStyle}>Staggered 60°</text><text x="318" y="34" textAnchor="middle" style={labelStyle}>Eclipsed 0°</text>
    <circle cx="112" cy="120" r="8" fill="#2868a8" /><circle cx="112" cy="120" r="45" fill="none" stroke="#343849" strokeWidth="2" />
    <circle cx="318" cy="120" r="8" fill="#2868a8" /><circle cx="318" cy="120" r="45" fill="none" stroke="#343849" strokeWidth="2" />
    <path d="M112 112 L112 70 M105 124 L69 145 M119 124 L155 145 M318 112 L318 70 M311 124 L282 169 M325 124 L354 169" stroke="#2868a8" strokeWidth="3" />
    <path d="M151 98 L166 89 M112 165 V182 M73 142 L58 151 M318 75 V58 M279 142 L264 151 M357 142 L372 151" stroke="#c26b48" strokeWidth="2.5" />
    <path d="M70 154 Q112 197 154 154" fill="none" stroke="#8a6a4e" strokeWidth="1.5" /><path d="M276 154 Q318 197 360 154" fill="none" stroke="#8a6a4e" strokeWidth="1.5" />
  </svg>;
}

function NotebookText({ block }) {
  const sections = parseNotebookText(block.text);
  return sections.map((section, index) => {
    if (section.type === 'ordered' || section.type === 'unordered') {
      const List = section.type === 'ordered' ? 'ol' : 'ul';
      return <List className="notebook-list" lang={block.language || undefined} key={index}>
        {section.items.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}
      </List>;
    }
    return <p className="notebook-paragraph" lang={block.language || undefined} key={index}>
      {section.lines.map((line, lineIndex) => <span key={lineIndex}>{line}{lineIndex < section.lines.length - 1 && <br />}</span>)}
    </p>;
  });
}

function Block({ block, language }) {
  const diagramTitle = (block.diagramTitle || block.title)?.toLowerCase() || '';
  switch (block.type) {
    case 'heading':
      return <h2 className="hand-heading" lang={block.language || undefined}>{block.text}</h2>;
    case 'formula':
      return <div className="formula-box"><span className="ink-note" lang={block.language || undefined}>{block.label || 'Key formula'}</span><MathExpression latex={block.latex} /></div>;
    case 'example':
      return <section className="ink-example"><h3 lang={block.language || undefined}>✎ {block.title || 'Worked example'}</h3><p lang={block.language || undefined}>{block.text}</p></section>;
    case 'callout':
      return <aside className={`ink-callout ${block.tone || 'green'}`}><strong lang={block.language || undefined}>{block.title}</strong><p lang={block.language || undefined}>{block.text}</p></aside>;
    case 'diagram': {
      const chemistryKind = [
        'molecular polarity', 'periodic properties', 'organic electron displacement', 'reaction mechanism',
        'stereochemistry', 'computer system', 'chemistry graph', 'lab workflow',
        'bond length', 'fish-hook', 'carbene', 'hydrogen bond', 'r/s', 'molecular orbital', 'hybridisation', 'carbanion', 'ethane'
      ].find((kind) => diagramTitle.includes(kind)) || (diagramTitle.includes('apparatus workflow') ? 'lab workflow' : null);
      const chapterKind = [
        ['taylor', 'taylor approximation'],
        ['definite-integral', 'definite integral'],
        ['improper-integral', 'improper integral'],
        ['double-integral', 'double integral'],
        ['vector-calculus', 'vector calculus'],
        ['coordinates', 'coordinate systems'],
        ['tensor', 'tensor transformation'],
        ['center-of-mass', 'center of mass'],
        ['rigid-body', 'rigid body rotation'],
        ['orbit', 'planetary orbit']
      ].find(([, title]) => diagramTitle.includes(title))?.[0];
      const illustration = chemistryKind
        ? <ChemistryDiagram kind={chemistryKind} />
        : chapterKind
          ? <ChapterDiagram kind={chapterKind} />
        : diagramTitle.includes('vector')
        ? <VectorDiagram />
        : diagramTitle.includes('wave')
          ? <WaveDiagram />
          : diagramTitle.includes('curve')
            ? <CurveDiagram />
            : diagramTitle.includes('sequence')
              ? <SequenceDiagram />
            : diagramTitle.includes('mapping')
              ? <MappingDiagram />
              : <SetDiagram />;
      return <figure className="diagram">{illustration}<figcaption lang={block.language || undefined}>{block.title}: {block.text}</figcaption></figure>;
    }
    case 'image':
      return block.assetId ? <figure className="diagram uploaded-diagram"><a href={`/api/assets/${block.assetId}`} target="_blank" rel="noreferrer"><img src={`/api/assets/${block.assetId}`} alt={block.text || block.title || 'Educational diagram'} /></a>{block.title && <figcaption>{block.title}</figcaption>}</figure> : null;
    case 'text':
      return <NotebookText block={block} />;
    case 'table': {
      const rows = parseNotebookTable(block.text).map((row) =>
        row.map((cell) => localizeNotebookText(cell, language)));
      if (!rows.length) return null;
      return <div className="notebook-table-wrap"><table className="notebook-table"><thead><tr>{rows[0].map((cell, index) => <th key={index} scope="col">{cell}</th>)}</tr></thead><tbody>{rows.slice(1).map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody></table></div>;
    }
    case 'mcq':
      return <section className="exercise-box"><h3>{block.title || 'Quick check'}</h3><p>{block.text}</p><ol type="A">{(block.options || []).map((option, i) => <li key={i}>{option}</li>)}</ol>{block.answer && <p className="mcq-explanation"><strong>Answer: {block.answer}</strong>{block.explanation ? ` — ${block.explanation}` : ''}</p>}</section>;
    case 'summary':
      return <aside className="revision-box"><h3 lang={block.language || undefined}>{block.title || 'Revision'}</h3><p lang={block.language || undefined}>{block.text}</p></aside>;
    default:
      return <p className="notebook-paragraph" lang={block.language || undefined}>{block.text}</p>;
  }
}

export default function Notebook({ note, displayLanguage = 'en' }) {
  let blocks = [];
  try {
    blocks = Array.isArray(note.content) ? note.content : JSON.parse(note.content || '[]');
  } catch {
    blocks = [{ type: 'text', text: 'This note content could not be displayed.' }];
  }
  const localizedBlocks = localizeNotebookBlocks(blocks, displayLanguage);
  return (
    <article className="notebook-page" lang={displayLanguage}>
      <header className="notebook-header">
        <div><small>{note.subject_name} / {note.unit_name} / {note.topic_name}</small><h1>{localizeNotebookText(note.title, displayLanguage)}</h1></div>
        <span className="page-label">Study Hub · {displayLanguage === 'hi' ? 'हिन्दी' : 'English'}</span>
      </header>
      {note.syllabus_status === 'provisional' && <p className="provisional-banner">Provisional sample — verify against the current official syllabus.</p>}
      <div className="notebook-content">{localizedBlocks.map((block, index) => <Block key={index} block={block} language={displayLanguage} />)}</div>
      <footer className="notebook-footer">Study Hub · {note.unit_name} <span>✦</span></footer>
    </article>
  );
}

export const blockTypes = [
  ['text', 'Explanation'], ['heading', 'Section heading'], ['formula', 'Formula'], ['example', 'Worked example'],
  ['callout', 'Exam tip / warning'], ['diagram', 'Diagram'], ['image', 'Upload image'], ['table', 'Table'], ['mcq', 'MCQ'], ['summary', 'Revision summary']
];

export function BlockEditor({ blocks, onChange }) {
  const [uploading, setUploading] = useState(-1);
  const [uploadError, setUploadError] = useState('');
  const update = (index, patch) => onChange(blocks.map((block, i) => i === index ? { ...block, ...patch } : block));
  const remove = (index) => onChange(blocks.filter((_, i) => i !== index));
  const add = (type) => onChange([...blocks, type === 'formula' ? { type, label: '', latex: '' } : { type, title: '', text: '' }]);
  async function uploadImage(index, file) {
    if (!file) return;
    setUploading(index);
    setUploadError(null);
    try {
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('Could not read the selected image.'));
        reader.readAsDataURL(file);
      });
      const data = String(dataUrl).split(',')[1];
      const result = await api('/admin/assets', { method: 'POST', body: JSON.stringify({ filename: file.name, contentType: file.type, data }) });
      update(index, { assetId: result.id, filename: file.name });
    } catch (error) {
      setUploadError({ index, message: error instanceof Error ? error.message : 'Image upload failed.' });
    } finally {
      setUploading(-1);
    }
  }
  return (
    <div className="editor-blocks">
      {blocks.map((block, index) => (
        <section className="editor-block" key={index}>
          <div className="editor-block-top"><span>{blockTypes.find(([type]) => type === block.type)?.[1] || 'Text'}</span><button type="button" className="text-button danger-text" onClick={() => remove(index)}>Remove</button></div>
          {['heading', 'text'].includes(block.type) && <textarea aria-label="Content" value={block.text || ''} onChange={(e) => update(index, { text: e.target.value })} rows={block.type === 'heading' ? 2 : 4} required />}
          {block.type === 'formula' && <><input aria-label="Formula label" placeholder="Formula label" value={block.label || ''} onChange={(e) => update(index, { label: e.target.value })} /><input aria-label="LaTeX expression" placeholder="LaTeX, e.g. A \\cup B" value={block.latex || ''} onChange={(e) => update(index, { latex: e.target.value })} /></>}
          {['example', 'callout', 'summary'].includes(block.type) && <><input aria-label="Block heading" placeholder="Block heading" value={block.title || ''} onChange={(e) => update(index, { title: e.target.value })} /><textarea aria-label="Block content" value={block.text || ''} onChange={(e) => update(index, { text: e.target.value })} rows="3" />{block.type === 'callout' && <select aria-label="Callout color" value={block.tone || 'green'} onChange={(e) => update(index, { tone: e.target.value })}><option value="green">Example / tip (green)</option><option value="red">Warning (red)</option></select>}</>}
          {block.type === 'diagram' && <><input aria-label="Diagram title" placeholder="Diagram title" value={block.title || ''} onChange={(e) => update(index, { title: e.target.value })} /><textarea aria-label="Diagram caption" value={block.text || ''} onChange={(e) => update(index, { text: e.target.value })} rows="2" /><small>Set, mapping, vector, curve, wave, and Chemistry diagrams are selected from the title.</small></>}
          {block.type === 'image' && <><input aria-label="Image caption" placeholder="Image caption" value={block.title || ''} onChange={(e) => update(index, { title: e.target.value })} /><input aria-label="Image alternative text" placeholder="Describe this image for accessibility" value={block.text || ''} onChange={(e) => update(index, { text: e.target.value })} /><input type="file" accept="image/png,image/jpeg,image/webp" aria-label="Upload an image" onChange={(e) => uploadImage(index, e.target.files?.[0])} />{uploading === index && <small>Uploading image…</small>}{block.assetId && <small>Image uploaded: {block.filename || 'diagram'}</small>}{uploadError?.index === index && <small className="upload-error">{uploadError.message}</small>}</>}
          {block.type === 'table' && <textarea aria-label="Table content" placeholder={'Pipe-delimited values; first row is the header'} value={block.text || ''} onChange={(e) => update(index, { text: e.target.value })} rows="4" />}
          {block.type === 'mcq' && <><input aria-label="Question heading" placeholder="Question heading" value={block.title || ''} onChange={(e) => update(index, { title: e.target.value })} /><textarea aria-label="Question" value={block.text || ''} onChange={(e) => update(index, { text: e.target.value })} rows="2" /><textarea aria-label="Options" placeholder="One option per line" value={(block.options || []).join('\n')} onChange={(e) => update(index, { options: e.target.value.split('\n') })} rows="4" /></>}
        </section>
      ))}
      <div className="add-block-row"><label htmlFor="block-type">Add content block</label><select id="block-type" value="" onChange={(e) => { if (e.target.value) add(e.target.value); e.target.value = ''; }}><option value="">Choose a block…</option>{blockTypes.map(([type, label]) => <option value={type} key={type}>{label}</option>)}</select></div>
    </div>
  );
}
