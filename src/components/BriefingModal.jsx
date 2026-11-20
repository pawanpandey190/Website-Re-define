import React, { useState } from 'react';
import { X, Lock, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function BriefingModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    role: 'CIO',
    company: '',
    email: '',
    deploymentType: 'air-gap'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-800 font-mono text-xs font-bold uppercase">
            <Lock className="w-4 h-4 text-emerald-700" />
            <span>Confidential Executive Briefing Request</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center border border-emerald-300">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Briefing Request Received</h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                A Senior Enterprise Architect from Negentrophi will contact you via your corporate email within 4 business hours to provide the confidential NXPI Sovereign Architecture Dossier under mutual NDA.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="px-6 py-2.5 rounded-xl text-xs font-mono font-bold bg-slate-900 text-white hover:bg-slate-800 shadow"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs text-slate-600 leading-relaxed">
                Connect directly with our Enterprise AI Architects to evaluate air-gapped sovereign deployment and cryptographic auditability for your organization.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono text-slate-600 mb-1 font-bold">EXECUTIVE NAME</label>
                  <input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-emerald-600 font-sans"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-slate-600 mb-1 font-bold">C-SUITE / BOARD ROLE</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-emerald-600 font-sans"
                  >
                    <option value="CIO">Chief Information Officer (CIO)</option>
                    <option value="CISO">Chief Information Security Officer (CISO)</option>
                    <option value="CTO">Chief Technology Officer (CTO)</option>
                    <option value="CLO">Chief Legal Officer / General Counsel</option>
                    <option value="CRO">Chief Risk / Compliance Officer</option>
                    <option value="CEO">Chief Executive Officer / Board Member</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono text-slate-600 mb-1 font-bold">CORPORATE EMAIL (NO PUBLIC DOMAINS)</label>
                  <input
                    type="email"
                    required
                    placeholder="j.doe@enterprise.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-emerald-600 font-sans"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-slate-600 mb-1 font-bold">ENTERPRISE / ORGANIZATION</label>
                  <input
                    type="text"
                    required
                    placeholder="Global Financial / Healthcare Corp"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-emerald-600 font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-slate-600 mb-1 font-bold">PRIMARY ARCHITECTURAL MANDATE</label>
                <select
                  value={formData.deploymentType}
                  onChange={(e) => setFormData({ ...formData, deploymentType: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-emerald-600 font-sans"
                >
                  <option value="air-gap">Total Physical Air-Gap (Zero Public Egress)</option>
                  <option value="sovereignty">Strict Data Sovereignty & EU AI Act Compliance</option>
                  <option value="audit">Cryptographic Token Auditability & Legal Traceability</option>
                  <option value="shadow-ai">Shadow AI Governance & Unified Gateway</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-bold text-xs font-mono text-white bg-slate-900 hover:bg-slate-800 transition shadow-md uppercase tracking-wider"
                >
                  Schedule Private Architecture Briefing
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[10px] text-slate-500 font-mono text-center pt-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>Strict Non-Disclosure Agreement (NDA) automatically applied. Zero data sharing.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
