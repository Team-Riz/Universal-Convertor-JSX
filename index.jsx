// GitHub-ready Next.js single-page converter app
// File: pages/index.jsx

import React, { useState } from "react";

export default function ConvertersStarter() {
  const [tab, setTab] = useState('cbm');

  // CBM / Volumetric
  const [length, setLength] = useState(1);
  const [width, setWidth] = useState(1);
  const [height, setHeight] = useState(1);
  const [dimUnit, setDimUnit] = useState('m');
  const cbm = (() => {
    const L = parseFloat(length) || 0;
    const W = parseFloat(width) || 0;
    const H = parseFloat(height) || 0;
    if (dimUnit === 'cm') return (L * W * H) / 1e6;
    if (dimUnit === 'mm') return (L * W * H) / 1e9;
    return L * W * H;
  })();
  const volumetricWeightKg = cbm * 167;

  // AWG ↔ mm²
  const [awg, setAwg] = useState('10');
  const [mm2, setMm2] = useState('5.26');
  const [awgDirection, setAwgDirection] = useState('toMM2');

  const awgToMm2 = (a) => 0.012668 * Math.pow(92, (36 - parseFloat(a)) / 39);
  const mm2ToAwg = (m) => 36 - 39 * Math.log(parseFloat(m)/0.012668)/Math.log(92);
  const awgResult = awgDirection === 'toMM2' ? awgToMm2(awg) : mm2ToAwg(mm2);

  // Fuel cost per km
  const [fuelPrice, setFuelPrice] = useState('1.90');
  const [fuelConsumption, setFuelConsumption] = useState('10');
  const fuelCostPerKm = (parseFloat(fuelPrice) * parseFloat(fuelConsumption))/100;

  const copy = (text) => navigator.clipboard && navigator.clipboard.writeText(text);

  return (
    <div className="max-w-4xl mx-auto p-4 font-sans">
      <header className="mb-4">
        <h1 className="text-2xl font-semibold">AVR Single-page Converters</h1>
        <p className="text-sm text-gray-600">CBM • AWG ↔ mm² • Fuel Cost / km</p>
      </header>

      <nav className="flex gap-2 mb-4">
        <button onClick={() => setTab('cbm')} className={`px-3 py-1 rounded ${tab==='cbm'?'bg-sky-600 text-white':'bg-gray-100'}`}>CBM / Volumetric</button>
        <button onClick={() => setTab('awg')} className={`px-3 py-1 rounded ${tab==='awg'?'bg-sky-600 text-white':'bg-gray-100'}`}>AWG ↔ mm²</button>
        <button onClick={() => setTab('fuel')} className={`px-3 py-1 rounded ${tab==='fuel'?'bg-sky-600 text-white':'bg-gray-100'}`}>Fuel Cost / km</button>
      </nav>

      <main className="bg-white p-4 rounded shadow-sm">
        {tab==='cbm' && (
          <section>
            <h2 className="text-lg font-medium mb-2">CBM / Volumetric</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-3">
              <input value={length} onChange={e=>setLength(e.target.value)} placeholder="Length" className="border rounded p-2" />
              <input value={width} onChange={e=>setWidth(e.target.value)} placeholder="Width" className="border rounded p-2" />
              <input value={height} onChange={e=>setHeight(e.target.value)} placeholder="Height" className="border rounded p-2" />
            </div>
            <select value={dimUnit} onChange={e=>setDimUnit(e.target.value)} className="border rounded p-2 mb-3">
              <option value="m">meters</option>
              <option value="cm">centimeters</option>
              <option value="mm">millimeters</option>
            </select>
            <div className="text-sm mb-2">CBM: {cbm.toFixed(4)} m³</div>
            <div className="text-sm mb-2">Volumetric weight: {volumetricWeightKg.toFixed(1)} kg</div>
            <button onClick={()=>copy(`${cbm.toFixed(4)} m³`)} className="px-3 py-2 bg-gray-100 rounded">Copy</button>
          </section>
        )}

        {tab==='awg' && (
          <section>
            <h2 className="text-lg font-medium mb-2">AWG ↔ mm²</h2>
            <div className="flex gap-2 mb-3">
              <select value={awgDirection} onChange={e=>setAwgDirection(e.target.value)} className="border rounded p-2">
                <option value="toMM2">AWG → mm²</option>
                <option value="toAWG">mm² → AWG</option>
              </select>
              <input value={awgDirection==='toMM2'?awg:mm2} onChange={e=>awgDirection==='toMM2'?setAwg(e.target.value):setMm2(e.target.value)} placeholder={awgDirection==='toMM2'?'AWG':'mm²'} className="border rounded p-2" />
            </div>
            <div className="text-xl font-semibold mb-3">Result: {awgResult.toFixed(3)} {awgDirection==='toMM2'?'mm²':'AWG'}</div>
            <button onClick={()=>copy(awgResult.toFixed(3))} className="px-3 py-2 bg-gray-100 rounded">Copy</button>
          </section>
        )}

        {tab==='fuel' && (
          <section>
            <h2 className="text-lg font-medium mb-2">Fuel Cost per km</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
              <input value={fuelPrice} onChange={e=>setFuelPrice(e.target.value)} placeholder="Fuel price QAR/L" className="border rounded p-2" />
              <input value={fuelConsumption} onChange={e=>setFuelConsumption(e.target.value)} placeholder="Consumption L/100km" className="border rounded p-2" />
            </div>
            <div className="text-xl font-semibold mb-3">Cost per km: QAR {fuelCostPerKm.toFixed(3)}</div>
            <button onClick={()=>copy(fuelCostPerKm.toFixed(3))} className="px-3 py-2 bg-gray-100 rounded">Copy</button>
          </section>
        )}
      </main>
    </div>
  );
}
