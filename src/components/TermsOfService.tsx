import React from 'react';
import { X, FileText, Scale, BadgeAlert, AlertCircle, ChevronRight } from 'lucide-react';

interface TermsOfServiceProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TermsOfService({ isOpen, onClose }: TermsOfServiceProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

      {/* Center container */}
      <div className="flex min-h-screen items-center justify-center p-4 text-center sm:p-0">
        <div className="relative transform overflow-hidden rounded-sm bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-3xl border-2 border-deep-slate industrial-shadow">
          
          {/* Header */}
          <div className="bg-deep-slate text-white px-6 py-4 flex items-center justify-between border-b-4 border-breaker-orange">
            <div className="flex items-center gap-3">
              <Scale className="w-5 h-5 text-breaker-orange" />
              <h3 className="font-headline font-black text-lg tracking-tight uppercase" id="modal-title">
                Terms of Service
              </h3>
            </div>
            <button 
              onClick={onClose}
              className="rounded-lg p-1 text-slate-400 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content Body */}
          <div className="px-6 py-8 max-h-[70vh] overflow-y-auto space-y-6 text-slate-600 text-sm leading-relaxed font-sans">
            <div className="border-b border-slate-100 pb-4">
              <p className="font-mono text-xs text-slate-500 uppercase tracking-widest font-bold">
                Last Updated: June 22, 2026
              </p>
              <h4 className="text-xl font-headline font-bold text-deep-slate mt-2 tracking-tight">
                Operating Conditions & Agreement
              </h4>
              <p className="mt-2 text-[15px]">
                Welcome to Gosberton Breakers Ltd. Please review our operating terms before initiating any scrap collections or buy requests. By requesting a service or receiving an instant valuation, you agree to these conditions.
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="font-headline font-bold text-deep-slate text-[15px] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-breaker-orange rounded-full"></span>
                1. Quotations and Vehicle Descriptions
              </h5>
              <p>
                All instant quotes generated via are subjective and depend on the accuracy of matching registrations and description characteristics (body integrity, structural components present, and ignition ability). We reserve the right to review valuations on-site if:
              </p>
              <ul className="list-none pl-4 space-y-2">
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-breaker-orange shrink-0 mt-0.5" />
                  <span>The vehicle is missing critical mechanical assemblies (such as the engine, catalytic converter, or wheels).</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-breaker-orange shrink-0 mt-0.5" />
                  <span>The vehicle is packed full of extraneous waste, debris, or domestic garbage.</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h5 className="font-headline font-bold text-deep-slate text-[15px] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-breaker-orange rounded-full"></span>
                2. Free Vehicle Collection Limit Range
              </h5>
              <p>
                Free vehicle collection is offered within our primary 50-mile operational radius centered from PE11 4JL (including Spalding, Holbeach, Boston, Donington, Skegness, Louth, King's Lynn, and surrounding areas). Locations beyond our boundary ring will be handled strictly on-call with potential travel surcharge notifications.
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="font-headline font-bold text-deep-slate text-[15px] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-breaker-orange rounded-full"></span>
                3. Scrap Metal Dealers Act 2013 Requirements
              </h5>
              <p>
                By law under the Scrap Metal Dealers Act 2013, we must verify the customer's identity. To legally hand over a vehicle, you must provide:
              </p>
              <ul className="list-none pl-4 space-y-1">
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-breaker-orange shrink-0" />
                  <span>Photo ID containing your current residence address.</span>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-breaker-orange shrink-0" />
                  <span>Your logbook (V5C) registration document.</span>
                </li>
              </ul>
              <p className="mt-2 text-deep-slate font-bold flex items-center gap-1.5 bg-slate-50 p-2.5 border border-slate-200">
                <AlertCircle className="w-4 h-4 text-breaker-orange" />
                No CASH of any form will be exchanged for scrap metal. Payments are always bank transfer.
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="font-headline font-bold text-deep-slate text-[15px] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-breaker-orange rounded-full"></span>
                4. Recycled Auto Parts Shop (eBay)
              </h5>
              <p>
                All premium used vehicle assemblies are checked for visual structural integrity. Our component stock inventory and retail sales transactions are hosted on eBay for protection. Standard delivery guarantees, return warranties, and terms of shipping follow our official eBay listing rules strictly.
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="font-headline font-bold text-deep-slate text-[15px] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-breaker-orange rounded-full"></span>
                5. Registered Offices Details
              </h5>
              <p>
                Gosberton Breakers LTD is a company registered in England and Wales under Company Registration Number (CRN) 14746390 with registered offices at Gosberton Breakers LTD, Spalding, United Kingdom, PE11 4JL, VAT Number GB 469874714.
              </p>
            </div>
          </div>

          {/* Footer controls */}
          <div className="bg-slate-50 px-6 py-4 flex justify-end gap-3 border-t border-slate-200">
            <button 
              onClick={onClose}
              className="px-5 py-2.5 bg-deep-slate text-white text-xs font-mono font-bold uppercase tracking-wider hover:bg-breaker-orange transition-colors"
            >
              Accept Terms
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
