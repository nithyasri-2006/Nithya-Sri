import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, TrendingUp, AlertTriangle, ShieldCheck, HelpCircle, Send, Play, DollarSign, MapPin, Smartphone, Clock, RefreshCw } from 'lucide-react';

// ==========================================
// 1. AGROCONNECT SIMULATOR
// ==========================================
export function AgroConnectSimulator() {
  const [crop, setCrop] = useState('Rice');
  const [quantity, setQuantity] = useState(100); // bags
  const [isSelling, setIsSelling] = useState(false);
  const [showInvoice, setShowInvoice] = useState(false);

  const cropData: { [key: string]: { middlemanPrice: number; directPrice: number; unit: string } } = {
    Rice: { middlemanPrice: 12, directPrice: 28, unit: 'Bag' },
    Tomato: { middlemanPrice: 8, directPrice: 22, unit: 'Crate' },
    Onion: { middlemanPrice: 15, directPrice: 35, unit: 'Sack' },
    Wheat: { middlemanPrice: 10, directPrice: 24, unit: 'Bag' },
  };

  const current = cropData[crop];
  const middlemanEarnings = current.middlemanPrice * quantity;
  const directEarnings = current.directPrice * quantity;
  const surplus = directEarnings - middlemanEarnings;

  const handleSell = () => {
    setIsSelling(true);
    setTimeout(() => {
      setIsSelling(false);
      setShowInvoice(true);
    }, 1500);
  };

  return (
    <div className="bg-slate-900 text-white rounded-xl p-6 border border-slate-800">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
          <TrendingUp className="h-5 w-5" />
        </div>
        <div>
          <h4 className="font-semibold text-base font-display">Farmer Profit Calculator</h4>
          <p className="text-xs text-slate-400">Direct-to-consumer value visualizer</p>
        </div>
      </div>

      {!showInvoice ? (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Select Crop</label>
              <select
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
              >
                {Object.keys(cropData).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Quantity ({current.unit}s)</label>
              <input
                type="number"
                min="10"
                max="1000"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-lg p-4 space-y-4">
            {/* Earnings comparison bar chart */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">Traditional (Via Middlemen)</span>
                <span className="font-semibold text-slate-200">${middlemanEarnings}</span>
              </div>
              <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(middlemanEarnings / directEarnings) * 100}%` }}
                  className="h-full bg-red-400"
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  AgroConnect (Direct Consumer)
                </span>
                <span className="font-semibold text-emerald-400">${directEarnings}</span>
              </div>
              <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  className="h-full bg-gradient-to-r from-emerald-500 to-green-400"
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            <div className="pt-2 border-t border-slate-700 flex justify-between items-center">
              <span className="text-xs text-slate-400">Additional Farmer Income</span>
              <span className="text-sm font-bold text-emerald-400 flex items-center gap-1">
                +${surplus} ({(surplus / middlemanEarnings * 100).toFixed(0)}% More Profit)
              </span>
            </div>
          </div>

          <button
            onClick={handleSell}
            disabled={isSelling}
            className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-800 text-white py-2 px-4 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2"
          >
            {isSelling ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                Connecting with City Buyers...
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                Sell Direct to Consumers
              </>
            )}
          </button>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-emerald-950/40 border border-emerald-500/30 rounded-lg p-5 space-y-4"
        >
          <div className="flex items-center gap-2 text-emerald-400">
            <ShieldCheck className="h-5 w-5" />
            <span className="font-semibold text-sm">Deal Completed Successfully!</span>
          </div>

          <div className="text-xs space-y-2 text-slate-300">
            <div className="flex justify-between">
              <span>Farmer Name:</span>
              <span className="text-white">Nithya Sri (Lead Dev Partner)</span>
            </div>
            <div className="flex justify-between">
              <span>Crop Sold:</span>
              <span className="text-white">{crop}</span>
            </div>
            <div className="flex justify-between">
              <span>Quantity:</span>
              <span className="text-white">{quantity} {current.unit}s</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-emerald-500/20 text-sm font-bold text-emerald-400">
              <span>Total Payout Received:</span>
              <span>${directEarnings}</span>
            </div>
          </div>

          <button
            onClick={() => setShowInvoice(false)}
            className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 py-2 rounded-lg text-xs font-medium transition-colors"
          >
            Back to Calculator
          </button>
        </motion.div>
      )}
    </div>
  );
}

// ==========================================
// 2. SAFECAMPUS SIMULATOR
// ==========================================
interface CampusZone {
  id: string;
  name: string;
  status: 'safe' | 'warning' | 'alert';
  studentsCount: number;
  evacuated: boolean;
}

export function SafeCampusSimulator() {
  const [activeAlert, setActiveAlert] = useState<string | null>(null);
  const [zones, setZones] = useState<CampusZone[]>([
    { id: 'admin', name: 'Admin Building', status: 'safe', studentsCount: 145, evacuated: false },
    { id: 'hostel', name: 'Student Hostel', status: 'safe', studentsCount: 420, evacuated: false },
    { id: 'library', name: 'Central Library', status: 'safe', studentsCount: 210, evacuated: false },
    { id: 'lab', name: 'IT Lab Block', status: 'safe', studentsCount: 180, evacuated: false },
  ]);
  const [systemLogs, setSystemLogs] = useState<string[]>(['SafeCampus Dashboard Booted. System Normal.']);
  const [simulationActive, setSimulationActive] = useState(false);

  const triggerAlert = (alertType: string) => {
    setActiveAlert(alertType);
    setSimulationActive(true);

    let updatedZones: CampusZone[] = [];
    let logMsg = '';

    if (alertType === 'fire') {
      logMsg = '🚨 FIRE DETECTION SYSTEM TRIGGERED IN LAB BLOCK. EMERGENCY ALARM ACTIVE.';
      updatedZones = zones.map((z) => {
        if (z.id === 'lab') return { ...z, status: 'alert', evacuated: false };
        if (z.id === 'library') return { ...z, status: 'warning', evacuated: false };
        return { ...z, status: 'safe', evacuated: false };
      });
    } else if (alertType === 'weather') {
      logMsg = '⛈️ CYCLONE ALERT DISPATCHED. PREPARE ALL ZONES FOR EVACUATION TO HOSTEL SHIELDS.';
      updatedZones = zones.map((z) => ({ ...z, status: 'warning', evacuated: false }));
    } else {
      logMsg = '🔒 EMERGENCY LOCKDOWN TRIGGERED. SUSPICIOUS ACTIVITY REPORTED NEAR MAIN GATE.';
      updatedZones = zones.map((z) => ({ ...z, status: 'alert', evacuated: false }));
    }

    setZones(updatedZones);
    setSystemLogs((prev) => [logMsg, '📡 Broadcast: Dispatching emergency notifications to 955 students...', ...prev]);
  };

  const runEvacuation = () => {
    setSystemLogs((prev) => ['🔄 Commencing evacuation routes...', ...prev]);
    setTimeout(() => {
      setZones((prevZones) =>
        prevZones.map((z) => (z.status !== 'safe' || activeAlert === 'weather' ? { ...z, evacuated: true, studentsCount: 0 } : z))
      );
      setSystemLogs((prev) => [
        '✅ EVACUATION COMPLETED: Evacuation routes executed. 955 students safe.',
        'ℹ️ SafeCampus check-in received 100% response.',
        ...prev,
      ]);
    }, 1500);
  };

  const resetSimulator = () => {
    setActiveAlert(null);
    setSimulationActive(false);
    setZones([
      { id: 'admin', name: 'Admin Building', status: 'safe', studentsCount: 145, evacuated: false },
      { id: 'hostel', name: 'Student Hostel', status: 'safe', studentsCount: 420, evacuated: false },
      { id: 'library', name: 'Central Library', status: 'safe', studentsCount: 210, evacuated: false },
      { id: 'lab', name: 'IT Lab Block', status: 'safe', studentsCount: 180, evacuated: false },
    ]);
    setSystemLogs(['System reset. Monitoring campuses under standard protocol.']);
  };

  return (
    <div className="bg-slate-900 text-white rounded-xl p-6 border border-slate-800">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-red-500/10 text-red-400 rounded-lg">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <div>
          <h4 className="font-semibold text-base font-display">Campus Crisis Orchestrator</h4>
          <p className="text-xs text-slate-400">Simulate incident monitoring and notifications</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Buttons to trigger alerts */}
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => triggerAlert('fire')}
            className={`py-2 px-1 rounded-lg text-xs font-semibold flex flex-col items-center gap-1 transition-all border ${
              activeAlert === 'fire'
                ? 'bg-red-500/20 border-red-500 text-red-400'
                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300'
            }`}
          >
            <span>🚨</span>
            <span>Fire Alarm</span>
          </button>
          <button
            onClick={() => triggerAlert('weather')}
            className={`py-2 px-1 rounded-lg text-xs font-semibold flex flex-col items-center gap-1 transition-all border ${
              activeAlert === 'weather'
                ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300'
            }`}
          >
            <span>⛈️</span>
            <span>Cyclone Alert</span>
          </button>
          <button
            onClick={() => triggerAlert('lockdown')}
            className={`py-2 px-1 rounded-lg text-xs font-semibold flex flex-col items-center gap-1 transition-all border ${
              activeAlert === 'lockdown'
                ? 'bg-rose-500/20 border-rose-500 text-rose-400'
                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300'
            }`}
          >
            <span>🔒</span>
            <span>Lockdown</span>
          </button>
        </div>

        {/* Dynamic Map/Zone UI */}
        <div className="grid grid-cols-2 gap-3 bg-slate-950 p-4 rounded-lg border border-slate-800">
          {zones.map((zone) => {
            let statusColor = 'border-slate-800 bg-slate-900/60 text-slate-300';
            if (zone.status === 'warning') statusColor = 'border-amber-500/50 bg-amber-500/5 text-amber-300';
            if (zone.status === 'alert') statusColor = 'border-red-500/50 bg-red-500/5 text-red-300';

            return (
              <div
                key={zone.id}
                className={`p-3 rounded-lg border flex flex-col justify-between h-20 transition-all ${statusColor}`}
              >
                <div className="flex justify-between items-start">
                  <span className="font-semibold text-xs">{zone.name}</span>
                  {zone.evacuated ? (
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                      Evacuated
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-500">Live</span>
                  )}
                </div>
                <div className="text-xs text-slate-400 flex items-center justify-between">
                  <span>Occupants:</span>
                  <span className="font-mono text-white font-medium">{zone.studentsCount}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Controls */}
        {simulationActive && (
          <div className="flex gap-2">
            <button
              onClick={runEvacuation}
              className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2 rounded-lg text-xs transition-colors flex items-center justify-center gap-1"
            >
              <Send className="h-3 w-3" /> Execute Evacuation Routes
            </button>
            <button
              onClick={resetSimulator}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 py-2 px-3 rounded-lg text-xs transition-colors"
            >
              Reset
            </button>
          </div>
        )}

        {/* System logs console */}
        <div>
          <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Broadcast Security Console</span>
          <div className="mt-1 bg-slate-950 text-emerald-400 font-mono text-[11px] p-3 rounded-lg h-24 overflow-y-auto border border-slate-800 space-y-1 scrollbar-thin">
            {systemLogs.map((log, idx) => (
              <div key={idx} className={`${idx === 0 ? 'text-white font-medium' : 'text-emerald-500/70'}`}>
                &gt; {log}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. FRAUD DETECTION SIMULATOR
// ==========================================
export function FraudDetectionSimulator() {
  const [amount, setAmount] = useState(250);
  const [location, setLocation] = useState('Domestic');
  const [velocity, setVelocity] = useState('Standard');
  const [device, setDevice] = useState('Recognized');
  const [evalResult, setEvalResult] = useState<{
    verdict: 'APPROVED' | 'SUSPICIOUS' | 'BLOCKED';
    score: number;
    reasons: string[];
  } | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const handleEvaluate = () => {
    setIsEvaluating(true);
    setEvalResult(null);

    setTimeout(() => {
      let score = 0;
      const reasons: string[] = [];

      // Rules engine
      if (amount > 5000) {
        score += 40;
        reasons.push('High value transaction limit exceeded ($5,000+)');
      } else if (amount > 1000) {
        score += 15;
      }

      if (location === 'High-Risk Int.') {
        score += 45;
        reasons.push('Geographic location flagged as high-risk/embargoed');
      } else if (location === 'International') {
        score += 20;
        reasons.push('Unusual international transaction origin');
      }

      if (velocity === 'Immediate') {
        score += 35;
        reasons.push('High transaction frequency (Velocity rule trigger)');
      }

      if (device === 'Unknown Device') {
        score += 25;
        reasons.push('Unregistered or spoofed device fingerprint ID');
      }

      let verdict: 'APPROVED' | 'SUSPICIOUS' | 'BLOCKED' = 'APPROVED';
      if (score >= 70) verdict = 'BLOCKED';
      else if (score >= 35) verdict = 'SUSPICIOUS';

      setEvalResult({ verdict, score, reasons: reasons.length ? reasons : ['Normal parameters detected. Secure channel safe.'] });
      setIsEvaluating(false);
    }, 1200);
  };

  return (
    <div className="bg-slate-900 text-white rounded-xl p-6 border border-slate-800">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div>
          <h4 className="font-semibold text-base font-display">Spring Boot Fraud Engine</h4>
          <p className="text-xs text-slate-400">Evaluate banking risk algorithms</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[10px] text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
              <DollarSign className="h-3 w-3 text-slate-500" /> Amount
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[10px] text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
              <MapPin className="h-3 w-3 text-slate-500" /> Location
            </label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none"
            >
              <option value="Domestic">Domestic (Karur/Chennai)</option>
              <option value="International">International (New York)</option>
              <option value="High-Risk Int.">High-Risk (Embargo Zone)</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
              <Clock className="h-3 w-3 text-slate-500" /> Velocity
            </label>
            <select
              value={velocity}
              onChange={(e) => setVelocity(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none"
            >
              <option value="Standard">Standard (Hours Apart)</option>
              <option value="Immediate">Immediate (&lt;10s since last)</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
              <Smartphone className="h-3 w-3 text-slate-500" /> Fingerprint
            </label>
            <select
              value={device}
              onChange={(e) => setDevice(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none"
            >
              <option value="Recognized">Recognized Device (Safe)</option>
              <option value="Unknown Device">Unknown User Agent</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleEvaluate}
          disabled={isEvaluating}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-800 text-white font-medium py-2 rounded-lg text-xs transition-colors flex items-center justify-center gap-1"
        >
          {isEvaluating ? (
            <>
              <RefreshCw className="h-3.5 w-3.5 animate-spin" /> Evaluating Rules...
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" /> Fire Security Evaluator
            </>
          )}
        </button>

        <AnimatePresence mode="wait">
          {evalResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`p-4 rounded-lg border ${
                evalResult.verdict === 'APPROVED'
                  ? 'bg-emerald-950/20 border-emerald-500/30'
                  : evalResult.verdict === 'SUSPICIOUS'
                  ? 'bg-amber-950/20 border-amber-500/30'
                  : 'bg-rose-950/20 border-rose-500/30'
              }`}
            >
              <div className="flex justify-between items-center mb-2.5">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Engine Result</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold border ${
                    evalResult.verdict === 'APPROVED'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      : evalResult.verdict === 'SUSPICIOUS'
                      ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                  }`}
                >
                  {evalResult.verdict}
                </span>
              </div>

              <div className="space-y-1.5 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-slate-400">Risk Score:</span>
                  <span className="font-mono font-semibold">{evalResult.score} / 100</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Rules Block Flag Trigger:</span>
                  <ul className="list-disc pl-4 space-y-0.5 text-slate-200">
                    {evalResult.reasons.map((r, idx) => (
                      <li key={idx}>{r}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
