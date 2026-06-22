import React from 'react';
import { X, Shield, Lock, Eye, FileText, ChevronRight } from 'lucide-react';

interface PrivacyPolicyProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PrivacyPolicy({ isOpen, onClose }: PrivacyPolicyProps) {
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
              <Shield className="w-5 h-5 text-breaker-orange" />
              <h3 className="font-headline font-black text-lg tracking-tight uppercase" id="modal-title">
                Privacy Policy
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
                Our Commitment to Your Privacy
              </h4>
              <p className="mt-2 text-[15px]">
                Gosberton Breakers Ltd ("we", "us", or "our") values your trust. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, request a vehicle evaluation, or purchase used automotive components.
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="font-headline font-bold text-deep-slate text-[15px] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-breaker-orange rounded-full"></span>
                1. Information We Collect
              </h5>
              <p>
                To provide scrap collection services and online parts sales, we may collect:
              </p>
              <ul className="list-none pl-4 space-y-2">
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-breaker-orange shrink-0 mt-0.5" />
                  <span><strong>Vehicle & Registration Data:</strong> License plate (registration) numbers, vehicle make, model, year, and condition.</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-breaker-orange shrink-0 mt-0.5" />
                  <span><strong>Contact Information:</strong> Phone numbers, email addresses, names, and physical addresses (for scrap collection pick-up arrangements).</span>
                </li>
                <li className="flex items-start gap-2">
                  <ChevronRight className="w-4 h-4 text-breaker-orange shrink-0 mt-0.5" />
                  <span><strong>Financial Details:</strong> Bank transfer details for facilitating immediate on-site electronic payment.</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h5 className="font-headline font-bold text-deep-slate text-[15px] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-breaker-orange rounded-full"></span>
                2. Legal Basis and DVLA Notification
              </h5>
              <p>
                Under the UK General Data Protection Regulation (UK GDPR), we process this data to fulfill our contract with you (arranging your vehicle collection) and to follow legal obligations regarding automotive disposal. This includes reporting scrap collection details to the DVLA via official Certificates of Destruction.
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="font-headline font-bold text-deep-slate text-[15px] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-breaker-orange rounded-full"></span>
                3. UK Scrap Metal Dealers Act 2013 Compliance
              </h5>
              <p>
                In accordance with the Scrap Metal Dealers Act 2013, we are legally required to verify the identity of individuals selling metallic scrap/vehicles and maintain records. Cash purchases of vehicles for scrap are strictly prohibited. Safe bank transfers are processed immediately.
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="font-headline font-bold text-deep-slate text-[15px] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-breaker-orange rounded-full"></span>
                4. Data Retention & Safeguards
              </h5>
              <p>
                Your personal details are stored on secure servers with industrial encryption. We do not sell or rent customer data. Records required by licensing authorities (such as the Environment Agency or local district councils) are securely kept only as long as legislated.
              </p>
            </div>

            <div className="space-y-3 pb-4">
              <h5 className="font-headline font-bold text-deep-slate text-[15px] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-breaker-orange rounded-full"></span>
                5. Contact Us
              </h5>
              <p>
                If you have queries about your data usage, please get in touch:
              </p>
              <div className="bg-slate-50 p-4 border border-slate-200 font-mono text-xs text-deep-slate space-y-1">
                <div>Gosberton Breakers LTD</div>
                <div>Spalding, United Kingdom, PE11 4JL</div>
                <div>Email: gosbertonbreakersltd@gmail.com</div>
                <div>Phone: +44 7737 335911</div>
                <div>CRN: 14746390</div>
              </div>
            </div>
          </div>

          {/* Footer controls */}
          <div className="bg-slate-50 px-6 py-4 flex justify-end gap-3 border-t border-slate-200">
            <button 
              onClick={onClose}
              className="px-5 py-2.5 bg-deep-slate text-white text-xs font-mono font-bold uppercase tracking-wider hover:bg-breaker-orange transition-colors"
            >
              I Understand
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
