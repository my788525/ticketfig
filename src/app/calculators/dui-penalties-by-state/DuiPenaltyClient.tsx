'use client'

import React, { useState, useId } from 'react'

interface StateDuiRule {
  state: string
  name: string
  firstJail: string
  firstFine: string
  firstSuspension: string
  iidMandatory: boolean
  highBacThreshold: number
  lookbackYears: number
  notes: string
}

const STATE_DATA: Record<string, StateDuiRule> = {
  CA: {
    state: 'CA',
    name: 'California',
    firstJail: '0 to 6 Months (Probation Typical)',
    firstFine: '$390 to $1,000 (+ penalty assessments ~ $2,500 total)',
    firstSuspension: '4 to 10 Months (Immediate restricted with IID)',
    iidMandatory: true,
    highBacThreshold: 0.15,
    lookbackYears: 10,
    notes: 'Allows immediate restricted license with IID installation, SR-22 insurance, and AB-541 DUI class enrollment.',
  },
  FL: {
    state: 'FL',
    name: 'Florida',
    firstJail: 'Up to 6 Months (Up to 9 months if BAC >= 0.15)',
    firstFine: '$500 to $1,000 (Up to $2,000 if high BAC)',
    firstSuspension: '6 Months to 1 Year (Administrative 6-month hard suspension)',
    iidMandatory: false,
    highBacThreshold: 0.15,
    lookbackYears: 5,
    notes: 'Mandatory 50 hours of community service or $10/hour buy-out; vehicle impoundment for 10 days.',
  },
  TX: {
    state: 'TX',
    name: 'Texas',
    firstJail: '3 to 180 Days (Mandatory 72-hour minimum)',
    firstFine: 'Up to $2,000 (Class B misdemeanor) + state traffic fine',
    firstSuspension: '90 Days to 1 Year',
    iidMandatory: false,
    highBacThreshold: 0.15,
    lookbackYears: 99,
    notes: 'BAC 0.15+ elevates charge to Class A misdemeanor with up to 1 year jail and mandatory IID.',
  },
  NY: {
    state: 'NY',
    name: 'New York',
    firstJail: 'Up to 1 Year (DWAI is non-criminal violation, DUI is misdemeanor)',
    firstFine: '$500 to $1,000',
    firstSuspension: '6 Months Revocation',
    iidMandatory: true,
    highBacThreshold: 0.18,
    lookbackYears: 10,
    notes: 'Leandras Law mandates IID on all vehicles owned or operated for at least 12 months.',
  },
  AZ: {
    state: 'AZ',
    name: 'Arizona',
    firstJail: '10 Days Minimum (9 days can be suspended upon alcohol screening)',
    firstFine: '$1,250+ in court assessments',
    firstSuspension: '90 Days (30-day hard suspension, 60-day restricted)',
    iidMandatory: true,
    highBacThreshold: 0.15,
    lookbackYears: 7,
    notes: 'Strictest DUI laws in US. Extreme DUI (BAC 0.15+) triggers mandatory 30 days jail; Super Extreme (0.20+) triggers 45 days.',
  },
  IL: {
    state: 'IL',
    name: 'Illinois',
    firstJail: 'Up to 1 Year (Mandatory community service or jail for high BAC)',
    firstFine: 'Up to $2,500',
    firstSuspension: '6 Months (Statutory Summary Suspension for failure)',
    iidMandatory: true,
    highBacThreshold: 0.16,
    lookbackYears: 99,
    notes: 'Monitoring Device Driving Permit (MDDP) allows driving with Breath Alcohol Ignition Interlock Device (BAIID).',
  },
  PA: {
    state: 'PA',
    name: 'Pennsylvania',
    firstJail: 'Probation up to 6 months (General impairment 0.08-0.099)',
    firstFine: '$300 to $5,000 depending on BAC tier',
    firstSuspension: 'No suspension for tier 1; 12 months for tier 2/3 (0.10%+)',
    iidMandatory: false,
    highBacThreshold: 0.16,
    lookbackYears: 10,
    notes: 'Three-tier penalty system based strictly on BAC bracket at time of arrest.',
  },
  OH: {
    state: 'OH',
    name: 'Ohio',
    firstJail: '3 Days Mandatory Minimum (or 72-hour driver intervention program)',
    firstFine: '$375 to $1,075',
    firstSuspension: '1 to 3 Years Class 5 suspension (court can grant privileges)',
    iidMandatory: false,
    highBacThreshold: 0.17,
    lookbackYears: 10,
    notes: 'Restricted plates (yellow party plates) may be ordered by court.',
  },
  GA: {
    state: 'GA',
    name: 'Georgia',
    firstJail: '1 to 10 Days (24 hours mandatory minimum in jail)',
    firstFine: '$300 to $1,000',
    firstSuspension: '1 Year (Eligible for limited driving permit immediately)',
    iidMandatory: false,
    highBacThreshold: 0.15,
    lookbackYears: 10,
    notes: 'Must complete 40 hours of community service and 20-hour Risk Reduction program.',
  },
  NC: {
    state: 'NC',
    name: 'North Carolina',
    firstJail: '24 Hours to 30 Days (Level 5 lowest mitigating factors)',
    firstFine: 'Up to $200 (Level 5) to $4,000 (Level 1)',
    firstSuspension: '1 Year (Pre-trial civil revocation 30 days)',
    iidMandatory: false,
    highBacThreshold: 0.15,
    lookbackYears: 7,
    notes: 'Sentencing determined by Grossly Aggravating, Aggravating, and Mitigating factors.',
  },
}

export default function DuiPenaltyClient() {
  const [selectedState, setSelectedState] = useState<string>('CA')
  const [priorDuis, setPriorDuis] = useState<number>(0)
  const [bacLevel, setBacLevel] = useState<number>(0.12)
  const [refusedChemical, setRefusedChemical] = useState<boolean>(false)
  const [accidentDamage, setAccidentDamage] = useState<boolean>(false)

  // Lead capture state
  const [leadName, setLeadName] = useState<string>('')
  const [leadPhone, setLeadPhone] = useState<string>('')
  const [leadCounty, setLeadCounty] = useState<string>('')
  const [leadStatus, setLeadStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const stateId = useId()
  const priorId = useId()
  const bacId = useId()

  const currentRule = STATE_DATA[selectedState] || STATE_DATA['CA']
  const isHighBac = bacLevel >= currentRule.highBacThreshold

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!leadPhone.trim()) return
    setLeadStatus('sending')
    try {
      const payload = {
        site: 'licensefig.com',
        name: leadName || 'DUI Legal Inquiry',
        email: leadPhone.includes('@') ? leadPhone : 'dui-phone-lead@licensefig.com',
        subject: `[DUI DEFENSE URGENT LEAD] ${currentRule.name} (Offense #${priorDuis + 1}, BAC: ${bacLevel}%)`,
        message: `Phone/Contact: ${leadPhone}\nState: ${currentRule.name} (${selectedState})\nCounty/City: ${leadCounty}\nPrior Offenses: ${priorDuis}\nBAC Level: ${bacLevel}%\nRefusal: ${refusedChemical}\nAccident: ${accidentDamage}`,
      }
      const res = await fetch('https://mail.lianu.com/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (res.ok) {
        setLeadStatus('success')
      } else {
        setLeadStatus('error')
      }
    } catch {
      setLeadStatus('error')
    }
  }

  return (
    <div className="space-y-8">
      {/* Parameter Selection Card */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sm:p-8">
        <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
          <span className="w-8 h-8 rounded-lg bg-rose-600 text-white flex items-center justify-center mr-3 text-sm font-black">
            1
          </span>
          Select Jurisdiction & Case Factors
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label htmlFor={stateId} className="block text-sm font-semibold text-slate-700 mb-2">
              Arrest State / Jurisdiction
            </label>
            <select
              id={stateId}
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-rose-500 font-medium"
            >
              {Object.keys(STATE_DATA).map((st) => (
                <option key={st} value={st}>
                  {STATE_DATA[st].name} ({st})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={priorId} className="block text-sm font-semibold text-slate-700 mb-2">
              Prior DUI / OWI Convictions
            </label>
            <select
              id={priorId}
              value={priorDuis}
              onChange={(e) => setPriorDuis(parseInt(e.target.value))}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-rose-500 font-medium"
            >
              <option value={0}>1st Offense (No Priors in {currentRule.lookbackYears} Yrs)</option>
              <option value={1}>2nd Offense (1 Prior in Lookback Period)</option>
              <option value={2}>3rd+ Offense (Multiple Priors - Felony Exposure)</option>
            </select>
          </div>

          <div>
            <label htmlFor={bacId} className="block text-sm font-semibold text-slate-700 mb-2">
              Tested BAC Level: <span className="text-rose-600 font-bold">{bacLevel.toFixed(2)}%</span>
            </label>
            <input
              id={bacId}
              type="range"
              min="0.05"
              max="0.25"
              step="0.01"
              value={bacLevel}
              onChange={(e) => setBacLevel(parseFloat(e.target.value))}
              className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-rose-600 mt-2"
            />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>0.05% (Utah limit)</span>
              <span>0.08% (Legal limit)</span>
              <span>0.15%+ (High BAC)</span>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={refusedChemical}
              onChange={(e) => setRefusedChemical(e.target.checked)}
              className="w-4 h-4 text-rose-600 rounded border-slate-300 focus:ring-rose-500"
            />
            <span className="text-sm font-medium text-slate-700">
              Refused Chemical Test (Breathalyzer / Blood Draw)
            </span>
          </label>
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="checkbox"
              checked={accidentDamage}
              onChange={(e) => setAccidentDamage(e.target.checked)}
              className="w-4 h-4 text-rose-600 rounded border-slate-300 focus:ring-rose-500"
            />
            <span className="text-sm font-medium text-slate-700">
              Traffic Collision or Property Damage Involved
            </span>
          </label>
        </div>
      </div>

      {/* Statutory Penalties Display */}
      <div className="bg-slate-900 text-white rounded-xl shadow-lg p-6 sm:p-8">
        <div className="border-b border-slate-800 pb-6 mb-6">
          <span className="text-xs uppercase font-bold text-rose-400 tracking-wider">
            {currentRule.name} Statutory Sentencing Range
          </span>
          <h3 className="text-2xl font-black text-white mt-1">
            Penalties for {priorDuis === 0 ? 'First-Offense' : priorDuis === 1 ? 'Second-Offense' : 'Repeat/Felony'} DUI
          </h3>
          {isHighBac && (
            <div className="mt-3 inline-block px-3 py-1 bg-rose-950/80 border border-rose-600 rounded-md text-xs font-bold text-rose-300">
              ⚠️ Aggravated High BAC Enhancement Triggered ({bacLevel.toFixed(2)}% &ge; {currentRule.highBacThreshold}%)
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-800/80 p-5 rounded-lg border border-slate-700">
            <span className="text-xs text-slate-400 uppercase font-semibold block mb-1">
              Jail Sentence Range
            </span>
            <span className="text-lg font-extrabold text-white block">
              {priorDuis === 0 ? currentRule.firstJail : priorDuis === 1 ? '10 to 365 Days Mandatory' : '1 to 5 Years State Prison'}
            </span>
            <p className="mt-2 text-xs text-slate-400">
              {priorDuis === 0 ? 'Probation and work release options may substitute jail in first offenses.' : 'Mandatory minimum active incarceration required by state code.'}
            </p>
          </div>

          <div className="bg-slate-800/80 p-5 rounded-lg border border-slate-700">
            <span className="text-xs text-slate-400 uppercase font-semibold block mb-1">
              Court Fines & Fees
            </span>
            <span className="text-lg font-extrabold text-amber-400 block">
              {priorDuis === 0 ? currentRule.firstFine : priorDuis === 1 ? '$1,000 to $4,000 + Assessments' : '$2,000 to $10,000+ + Surcharges'}
            </span>
            <p className="mt-2 text-xs text-slate-400">
              Total financial cost (including towing, alcohol classes, SR-22 insurance) typically ranges from $7,000 to $15,000.
            </p>
          </div>

          <div className="bg-slate-800/80 p-5 rounded-lg border border-slate-700">
            <span className="text-xs text-slate-400 uppercase font-semibold block mb-1">
              Driver License Suspension
            </span>
            <span className="text-lg font-extrabold text-rose-400 block">
              {priorDuis === 0 ? currentRule.firstSuspension : priorDuis === 1 ? '1 to 2 Years Suspension' : '3 to 5 Years Revocation'}
            </span>
            <p className="mt-2 text-xs text-slate-400">
              {refusedChemical ? 'Chemical test refusal triggers an automatic 1-year hard administrative suspension with NO restricted driving privileges in many states.' : currentRule.notes}
            </p>
          </div>
        </div>

        <div className="mt-6 p-4 bg-slate-800/50 rounded-lg border border-slate-700 text-xs text-slate-300">
          <strong>State Compliance Note:</strong> {currentRule.notes}
        </div>
      </div>

      {/* Emergency DUI Defense Consultation Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-rose-950 text-white rounded-xl shadow-md p-6 sm:p-8 border border-rose-900">
        <div className="max-w-2xl">
          <span className="text-xs font-bold text-rose-400 uppercase tracking-widest block mb-1">
            Emergency 24/7 DUI Defense Attorney Network
          </span>
          <h3 className="text-2xl font-bold text-white">
            Facing DUI Charges in {currentRule.name}? Act Within 10 Days
          </h3>
          <p className="mt-2 text-slate-300 text-sm leading-relaxed">
            In most states, you have as few as <strong>10 to 14 days</strong> from the arrest date to request an administrative DMV hearing to contest your automatic driver license suspension. Failing to request this hearing forfeits your driving privileges immediately.
          </p>

          <form onSubmit={handleLeadSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                value={leadName}
                onChange={(e) => setLeadName(e.target.value)}
                className="px-4 py-2.5 bg-slate-800/90 border border-slate-700 rounded-lg text-white placeholder-slate-400 text-sm focus:ring-2 focus:ring-rose-500"
              />
              <input
                type="tel"
                required
                placeholder="Phone Number (Urgent Callback)"
                value={leadPhone}
                onChange={(e) => setLeadPhone(e.target.value)}
                className="px-4 py-2.5 bg-slate-800/90 border border-slate-700 rounded-lg text-white placeholder-slate-400 text-sm focus:ring-2 focus:ring-rose-500"
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Arresting City or County (e.g. Los Angeles County, CA)"
                value={leadCounty}
                onChange={(e) => setLeadCounty(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-800/90 border border-slate-700 rounded-lg text-white placeholder-slate-400 text-sm focus:ring-2 focus:ring-rose-500"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-slate-400">
                🔒 Attorney-Client Privilege safeguards apply to all initial inquiries.
              </span>
              <button
                type="submit"
                disabled={leadStatus === 'sending'}
                className="px-6 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-semibold rounded-lg text-sm transition-colors shadow-sm disabled:opacity-50"
              >
                {leadStatus === 'sending' ? 'Connecting...' : 'Request Immediate Case Review'}
              </button>
            </div>

            {leadStatus === 'success' && (
              <div className="p-3 bg-emerald-900/60 border border-emerald-600 rounded text-emerald-200 text-sm text-center">
                ✓ Case details dispatched. An affiliated criminal defense attorney in {currentRule.name} will contact you shortly.
              </div>
            )}
            {leadStatus === 'error' && (
              <div className="p-3 bg-rose-900/60 border border-rose-600 rounded text-rose-200 text-sm text-center">
                ⚠️ Connection error. Please ensure your phone number is correct and retry.
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}
