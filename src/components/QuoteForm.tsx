import React, { useState } from 'react';
import { X, Car, Phone, Mail, User, MapPin, CheckCircle2, AlertTriangle, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import Logo from './Logo';

interface QuoteFormProps {
  isOpen: boolean;
  onClose: () => void;
  initialRegistration?: string;
}

export default function QuoteForm({ isOpen, onClose, initialRegistration = '' }: QuoteFormProps) {
  const [registration, setRegistration] = useState(initialRegistration);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [postcode, setPostcode] = useState('');
  const [carCondition, setCarCondition] = useState<'running' | 'starts_not_running' | 'not_running'>('not_running');
  const [deliveryMethod, setDeliveryMethod] = useState<'collection' | 'dropoff'>('collection');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync prop registration to local state when form opens or initialRegistration updates
  React.useEffect(() => {
    if (isOpen) {
      setRegistration(initialRegistration);
      setIsSubmitted(false);
    }
  }, [isOpen, initialRegistration]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create a beautifully formatted email body for the mailto protocol or submission display
    const conditionLabels = {
      running: 'Running & Drivable',
      starts_not_running: 'Starts but cannot be driven',
      not_running: 'Non-runner (No ignition/Broken)'
    };

    const deliveryLabels = {
      collection: 'Request Free Collection',
      dropoff: 'Drop-off at Gosberton Breakers Clough Rd Yard'
    };

    const emailSubject = `Scrap My Car Quote Request: ${registration.toUpperCase()}`;
    const emailBody = `*** IMPORTANT ACTION FOR RECIPIENT ***
Please REPLY to the customer's specified email: ${email}
Or call their mobile directly at: ${phone}
(Do NOT simply click reply-to if their sending mail client sent from another app details)
**************************************

Gosberton Breakers Scrap Quote Request

--- VEHICLE INFORMATION ---
Vehicle Registration: ${registration.toUpperCase()}
Car Condition: ${conditionLabels[carCondition]}
Delivery/Pickup Mode: ${deliveryLabels[deliveryMethod]}

--- CUSTOMER INFORMATION ---
Full Name: ${name}
Phone Number: ${phone}
Email Address: ${email}
Postcode/Location: ${postcode}

--- ADDITIONAL INFORMATION / NOTES ---
${message ? message : 'No additional comments provided.'}

--------------------------------------------------
Submitted via website quote generator. Please reply back or initiate a call within 1 hour.`;

    // Encode the mailto link with the correct recipient gosbertonbreakersltd@gmail.com
    const mailtoUrl = `mailto:gosbertonbreakersltd@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

    // Open mail client to complete the client-side email submission
    window.open(mailtoUrl, '_blank');

    // Trigger local success visual screen
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-[120] overflow-y-auto bg-slate-900/45 backdrop-blur-md" role="dialog" aria-modal="true">
      {/* Scrollable Container */}
      <div className="min-h-screen flex items-center justify-center p-4">
        
        {/* Main Card */}
        <div className="relative w-full max-w-2xl bg-white border-4 border-deep-slate rounded-sm shadow-2xl overflow-hidden my-8">
          
          {/* Top Bar with Brand and Close */}
          <div className="bg-deep-slate text-white px-6 py-4 flex items-center justify-between border-b-4 border-breaker-orange">
            <div className="flex items-center gap-2">
              <Logo className="h-8 w-8 shrink-0" />
              <span className="font-headline font-black text-sm uppercase tracking-wider">
                GOSBERTON <span className="text-breaker-orange">QUOTES</span>
              </span>
            </div>
            <button 
              onClick={onClose}
              className="rounded-lg p-1 text-slate-400 hover:text-white hover:bg-white/10 transition-colors focus:outline-none cursor-pointer"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-2xl font-black text-deep-slate uppercase tracking-tight">SCRAP VEHICLE EVALUATION</h3>
                <p className="text-sm text-slate-500 mt-1 font-medium">
                  Provide vehicle specs for a guaranteed top valuation. Real scrap deals processed within 1 hour.
                </p>
              </div>

              {/* Grid 1: Basic Vehicle Data */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-2">
                    1. Registration Number *
                  </label>
                  <div className="relative">
                    <input
                      required
                      placeholder="E.G. AA05 XYZ"
                      type="text"
                      value={registration}
                      onChange={(e) => setRegistration(e.target.value.toUpperCase())}
                      className="w-full font-mono text-lg font-bold border-2 border-slate-200 px-4 py-3 focus:border-breaker-orange outline-none uppercase tracking-wider rounded-sm transition-all text-deep-slate"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-2">
                    2. Vehicle Location / Postcode *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <MapPin className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      required
                      placeholder="E.G. PE11 4JL"
                      type="text"
                      value={postcode}
                      onChange={(e) => setPostcode(e.target.value.toUpperCase())}
                      className="w-full pl-11 border-2 border-slate-200 px-4 py-3 focus:border-breaker-orange outline-none rounded-sm font-semibold text-deep-slate"
                    />
                  </div>
                </div>
              </div>

              {/* Grid 2: Vehicle Condition Toggle */}
              <div>
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-3">
                  3. Car Condition Detail *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    { id: 'running', title: 'Running & Driver', desc: 'Starts and drives immediately' },
                    { id: 'starts_not_running', title: 'Starts, Non-Drive', desc: 'Engine runs but has mechanics block' },
                    { id: 'not_running', title: 'Not Running / Dead', desc: 'No mechanical output or ignition' }
                  ].map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setCarCondition(option.id as any)}
                      className={`p-4 border-2 text-left rounded-sm transition-all focus:outline-none ${carCondition === option.id ? 'bg-deep-slate border-breaker-orange text-white industrial-shadow-hover' : 'bg-slate-50/50 border-slate-200 hover:border-slate-300 text-slate-700'}`}
                    >
                      <div className="font-bold text-xs font-mono uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <Car className="w-4 h-4" />
                        {option.title}
                      </div>
                      <div className="text-[11px] opacity-80 leading-snug">{option.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid 3: Handover Logistics Toggle */}
              <div>
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-3">
                  4. Handover Preferences *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('collection')}
                    className={`p-4 border-2 text-left rounded-sm transition-all ${deliveryMethod === 'collection' ? 'bg-deep-slate border-breaker-orange text-white' : 'bg-slate-50/50 border-slate-200 hover:border-slate-300 text-slate-700'}`}
                  >
                    <div className="font-bold text-xs font-mono uppercase tracking-wider mb-1 text-breaker-orange">
                      FREE LOCAL COLLECTION
                    </div>
                    <div className="text-[11px] opacity-80">We pick it up directly from your address (0 cost).</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('dropoff')}
                    className={`p-4 border-2 text-left rounded-sm transition-all ${deliveryMethod === 'dropoff' ? 'bg-deep-slate border-breaker-orange text-white' : 'bg-slate-50/50 border-slate-200 hover:border-slate-300 text-slate-700'}`}
                  >
                    <div className="font-bold text-xs font-mono uppercase tracking-wider mb-1">
                      I WILL DROP IT OFF
                    </div>
                    <div className="text-[11px] opacity-80">Drive/tow it direct to our Gosberton Yard.</div>
                  </button>
                </div>
              </div>

              {/* Grid 4: Customer Details */}
              <div className="space-y-4 border-t border-slate-100 pt-5">
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-1">
                  5. Contact Specifications *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <User className="h-4 h-4 text-slate-400" />
                    </div>
                    <input
                      required
                      placeholder="Your Name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 border-2 border-slate-200 px-3 py-2.5 outline-none focus:border-breaker-orange rounded-sm text-sm text-deep-slate"
                    />
                  </div>

                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <Phone className="h-4 h-4 text-slate-400" />
                    </div>
                    <input
                      required
                      placeholder="Phone Number"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-10 border-2 border-slate-200 px-3 py-2.5 outline-none focus:border-breaker-orange rounded-sm text-sm text-deep-slate"
                    />
                  </div>

                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <Mail className="h-4 h-4 text-slate-400" />
                    </div>
                    <input
                      required
                      placeholder="Email Address"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 border-2 border-slate-200 px-3 py-2.5 outline-none focus:border-breaker-orange rounded-sm text-sm text-deep-slate"
                    />
                  </div>
                </div>
              </div>

              {/* Message Details */}
              <div>
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Additional Details / Missing Components
                </label>
                <textarea
                  placeholder="Does the vehicle run? Are all wheels present? Any major structural component missing?"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border-2 border-slate-200 p-3.5 focus:border-breaker-orange outline-none rounded-sm text-sm text-deep-slate"
                />
              </div>

              {/* Compliance note */}
              <div className="flex bg-slate-50 border border-slate-200 p-3 items-start gap-2 text-[11px] text-slate-500 leading-snug">
                <AlertTriangle className="w-4 h-4 text-breaker-orange shrink-0 mt-0.5" />
                <span>
                  By proceeding, you agree that Gosberton Breakers Ltd will verify paperwork on handover. In compliance with the UK Scrap Metal Dealers Act 2013, payment is always completed via direct bank transfer (no cash is permitted).
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={onClose}
                  className="font-mono text-xs font-bold uppercase text-slate-400 hover:text-deep-slate py-2 tracking-wider flex items-center gap-1 focus:outline-none"
                >
                  <ArrowLeft className="w-4 h-4" /> Cancel
                </button>
                <button
                  type="submit"
                  className="bg-breaker-orange text-white px-8 py-4 font-headline text-sm font-black uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all flex items-center gap-2 industrial-shadow"
                >
                  Submit Quote Draft <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          ) : (
            <div className="p-8 md:p-12 text-center space-y-6 flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-success-green/15 flex items-center justify-center border-2 border-success-green/30 text-success-green animate-bounce">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              
              <div className="space-y-2">
                <h4 className="text-2xl font-black text-deep-slate uppercase tracking-tight">
                  Quote Intake Initiated!
                </h4>
                <p className="text-slate-600 max-w-md mx-auto leading-relaxed text-sm">
                  We have drafted your email submission. Please ensure you clicked "Send" in your mail program so it flies straight to us at <strong className="text-deep-slate font-bold font-mono">gosbertonbreakersltd@gmail.com</strong>.
                </p>
              </div>

              <div className="bg-slate-50 border-2 border-slate-100 p-5 rounded max-w-md text-left text-xs text-slate-500 space-y-3 font-medium">
                <div className="font-mono font-bold text-deep-slate uppercase text-[10px] tracking-wider text-center border-b border-dashed border-slate-200 pb-2">
                  EXPECTED DISPATCH TIMELINE
                </div>
                <p>
                  🚀 <strong>Within 1 Hour:</strong> Our specialist pricing team will evaluate your vehicle and reply to you with an exact cash quotation.
                </p>
                <p>
                  📞 <strong>Callback Option:</strong> We may attempt to call you at <span className="font-mono text-deep-slate font-bold">{phone}</span> to coordinate direct vehicle collection and immediate on-site bank transfer.
                </p>
                <div className="pt-2 border-t border-slate-200/50 text-[11px] text-amber-600 flex items-start gap-1.5 leading-snug">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                  <span>
                    <strong>Sent from another email app (e.g., Hotmail)?</strong> That's completely fine! We will always use your specified preferred email <strong>{email}</strong> or phone number <strong>{phone}</strong> to reply to your inquiry.
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  setIsSubmitted(false);
                  onClose();
                }}
                className="px-6 py-3 bg-deep-slate text-white font-mono text-xs font-bold uppercase tracking-widest hover:bg-breaker-orange transition-colors rounded-sm"
              >
                Back To Homepage
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
