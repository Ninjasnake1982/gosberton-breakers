/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Phone, 
  Star, 
  Truck, 
  Settings2, 
  Car, 
  ShoppingBasket, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  Building2, 
  Headphones, 
  PoundSterling, 
  MapPin,
  Home,
  Plus,
  Minus,
  ArrowRight,
  Facebook,
  HelpCircle,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './components/Logo';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import QuoteForm from './components/QuoteForm';

export default function App() {
  const [registration, setRegistration] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showQuoteForm, setShowQuoteForm] = useState(false);

  const faqs = [
    {
      question: "Do you accept cars that are non-running or don't start?",
      answer: "Yes, definitely! We buy and recycle end-of-life vehicles in any state: running, non-running, crash-damaged, MOT failures, starting or not starting. When requesting a quote, please specify whether the engine runs, starts, or is completely dead – this helps us bring the correct lifting/towing equipment and calculate the best valuation."
    },
    {
      question: "Does my scrap car need to be dropped off, or will it be collected?",
      answer: "We provide 100% free, hassle-free vehicle collection directly from your home, driveway, or workplace across our extensive 50-mile service region (including Spalding, Boston, Holbeach, Skegness, Louth, and King's Lynn). There is absolutely no requirement to drop it off! However, if you prefer, you can arrange a bespoke drop-off slot at our Gosberton Clough facility with our team."
    },
    {
      question: "Do you hold a direct license, and how do I receive proof of scrap with the DVLA?",
      answer: "Gosberton Breakers operates with fully licensed Authorized Treatment Facilities (ATF) carrying active licenses to handle end-of-life vehicles safely and ecologically. We report directly to the DVLA database system. Once your vehicle is processed, we issue an official DVLA Certificate of Destruction (CoD) directly to your email or post. This CoD is your legally binding proof of scrap, completely absolving you of tax and licensing liabilities."
    },
    {
      question: "What paperwork do I need to scrap my car?",
      answer: "Ideally, you should provide your V5C registration certificate (logbook) and a valid photo ID (such as a UK driving licence or passport) so we can fulfill Scrap Metal Dealers Act obligations. If you have misplaced your logbook, we can still often assist you – just give our support team a call."
    },
    {
      question: "How and when will I be paid?",
      answer: "Payment is processed instantly on-site during vehicle hand-off. We make a secure and immediate bank transfer directly to your designated account. Please note: under the Scrap Metal Dealers Act 2013, cash payments for scrap metal or scrap vehicles are illegal in the UK."
    }
  ];

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-breaker-orange selection:text-white">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 md:px-8 h-16 bg-white border-b-2 border-slate-200">
        <div className="flex items-center gap-2">
          <Logo className="h-10 w-10 shrink-0" />
          <span className="text-xl md:text-2xl font-black tracking-tighter text-deep-slate uppercase">
            GOSBERTON <span className="text-breaker-orange">BREAKERS</span>
          </span>
        </div>

        {/* Desktop Header Navigation Tabs linking Used Parts and other segments */}
        <div className="hidden md:flex items-center gap-6 font-mono text-xs font-bold uppercase tracking-widest text-deep-slate">
          <button 
            onClick={() => setShowQuoteForm(true)} 
            className="hover:text-breaker-orange transition-colors cursor-pointer focus:outline-none"
          >
            Scrap My Car
          </button>
          <a 
            href="https://www.ebay.co.uk/str/gosbertonbreakers" 
            target="_blank" 
            rel="noreferrer"
            className="hover:text-breaker-orange transition-colors cursor-pointer"
          >
            Used Parts Shop (eBay)
          </a>
          <button 
            onClick={() => {
              const el = document.getElementById('serving-area');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="hover:text-breaker-orange transition-colors cursor-pointer focus:outline-none"
          >
            Service Area
          </button>
        </div>

        <a 
          className="bg-breaker-orange text-white px-4 py-2 rounded-lg font-headline font-bold text-sm tracking-tight hover:brightness-110 active:scale-95 transition-all"
          href="tel:+447737335911"
        >
          CALL NOW
        </a>
      </header>

      <main className="pt-16 pb-20 md:pb-0">
        {/* Hero Section */}
        <section className="relative px-4 py-16 md:py-28 bg-deep-slate text-white overflow-hidden">
          <div className="absolute inset-0 opacity-10 dot-grid"></div>
          <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
            <div>
              <span className="inline-block bg-breaker-orange text-white font-mono text-xs font-bold px-3 py-1 mb-6 rounded-sm uppercase tracking-widest">
                SPALDING & LINCOLNSHIRE
              </span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-none tracking-tight">
                Get the Best Price for Your <span className="text-breaker-orange italic">Scrap Car</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed mx-auto">
                Free local collection in Spalding and surrounding areas. We offer fair prices and an easy, hassle-free service to recycle your end-of-life vehicle.
              </p>
              
              <div className="bg-white p-5 rounded-xl border-2 border-industrial-gray industrial-shadow w-full max-w-md mx-auto text-left">
                <div className="flex flex-col gap-4 text-deep-slate">
                  <div className="relative">
                    <input 
                      className="w-full font-mono text-lg border-2 border-slate-200 p-4 focus:ring-2 focus:ring-breaker-orange focus:border-breaker-orange outline-none uppercase tracking-widest transition-all placeholder:text-slate-400" 
                      placeholder="ENTER REGISTRATION" 
                      type="text"
                      value={registration}
                      onChange={(e) => setRegistration(e.target.value.toUpperCase())}
                    />
                  </div>
                  <button 
                    onClick={() => setShowQuoteForm(true)}
                    className="w-full bg-breaker-orange text-white font-headline text-lg font-bold py-4 industrial-shadow-hover active:translate-y-0 active:translate-x-0 active:shadow-none cursor-pointer"
                  >
                    GET INSTANT QUOTE
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Bar */}
        <section className="bg-[#e9e8e6] py-8 border-b-2 border-slate-200 overflow-x-auto">
          <div className="flex justify-around items-center min-w-[800px] px-8 max-w-7xl mx-auto">
            <div className="flex items-center gap-3">
              <Star className="text-success-green fill-success-green w-6 h-6" />
              <span className="font-mono text-xs font-bold text-deep-slate uppercase tracking-wider">100% POSITIVE FEEDBACK</span>
            </div>
            <div className="h-8 w-px bg-slate-400/30"></div>
            <div className="flex items-center gap-3">
              <Truck className="text-breaker-orange w-6 h-6" />
              <span className="font-mono text-xs font-bold text-deep-slate uppercase tracking-wider">UK NATIONWIDE DELIVERY</span>
            </div>
            <div className="h-8 w-px bg-slate-400/30"></div>
            <div className="flex items-center gap-3">
              <Settings2 className="text-slate-500 w-6 h-6" />
              <span className="font-mono text-xs font-bold text-deep-slate uppercase tracking-wider">400+ PARTS LISTED</span>
            </div>
          </div>
        </section>

        {/* Services Bento Grid */}
        <section className="px-4 py-20 max-w-7xl mx-auto">
          <div className="flex flex-col gap-2 mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-deep-slate tracking-tight">Everything You Need, One Place</h2>
            <div className="h-2 w-32 bg-breaker-orange"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Scrap My Car */}
            <motion.div 
              whileHover={{ y: -4 }}
              className="group border-2 border-slate-200 p-8 md:p-12 bg-white industrial-shadow-hover h-full flex flex-col"
            >
              <div className="mb-8">
                <div className="w-16 h-16 bg-breaker-orange/10 rounded-xl flex items-center justify-center">
                  <Car className="w-10 h-10 text-breaker-orange" />
                </div>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-deep-slate mb-4">Scrap My Car</h3>
              <p className="text-slate-600 mb-8 text-lg leading-relaxed">
                Got an old, damaged, or non-running vehicle? Get a free, no-obligation evaluation. We'll give you a fair price and arrange collection at your convenience.
              </p>
              <ul className="space-y-4 mb-10 mt-auto">
                {['Free Collection', 'Instant Payment', 'Official Paperwork Handled'].map((item) => (
                  <li key={item} className="flex items-center gap-3 font-mono text-sm font-bold uppercase tracking-tight text-deep-slate">
                    <CheckCircle2 className="w-5 h-5 text-success-green" /> {item}
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => setShowQuoteForm(true)}
                className="w-full py-5 bg-deep-slate text-white font-headline font-bold text-lg hover:bg-breaker-orange transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                Get a Quote <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>

            {/* Quality Used Parts */}
            <motion.div 
              whileHover={{ y: -4 }}
              className="group border-2 border-slate-200 p-8 md:p-12 bg-white industrial-shadow-hover h-full flex flex-col"
            >
              <div className="mb-8">
                <div className="w-16 h-16 bg-breaker-orange/10 rounded-xl flex items-center justify-center">
                  <ShoppingBasket className="w-10 h-10 text-breaker-orange" />
                </div>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-deep-slate mb-4">Quality Used Parts</h3>
              <p className="text-slate-600 mb-8 text-lg leading-relaxed">
                Browse our extensive inventory of quality recycled car parts. Lights, body panels, engines, wheels, and more — all listed on eBay with fast UK delivery.
              </p>
              <div className="bg-slate-50 border-2 border-slate-100 p-5 mb-10 rounded-xl flex items-center justify-between mt-auto">
                <span className="font-mono text-sm font-bold text-deep-slate uppercase tracking-wider">EBAY STORE</span>
                <span className="bg-success-green text-white text-[10px] px-3 py-1 rounded-full font-black">400+ LISTINGS</span>
              </div>
              <a 
                href="https://www.ebay.co.uk/str/gosbertonbreakers" 
                target="_blank" 
                rel="noreferrer"
                className="w-full text-center py-5 border-2 border-deep-slate text-deep-slate font-headline font-bold text-lg hover:bg-deep-slate hover:text-white transition-all flex items-center justify-center gap-2"
              >
                Browse Parts Shop <ArrowRight className="w-5 h-5" />
              </a>
            </motion.div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-white py-24 border-y-2 border-slate-200">
          <div className="px-4 max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-extrabold text-deep-slate mb-6 tracking-tight">Trusted Across the UK</h2>
              <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto font-medium">We're a registered UK company with a proven track record of supplying quality used parts at fair prices.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {[
                { icon: ShieldCheck, title: 'QUALITY CHECKED', desc: 'All parts inspected' },
                { icon: Zap, title: 'FAST DISPATCH', desc: 'Quick UK delivery' },
                { icon: Building2, title: 'EST. 2024', desc: 'Fully Insured' },
                { icon: Headphones, title: 'FRIENDLY HELP', desc: 'Expert support' },
                { icon: PoundSterling, title: 'FAIR PRICING', desc: 'Best scrap value' },
                { icon: MapPin, title: 'LOCAL SERVICE', desc: 'Spalding & PE area' },
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center text-center p-4 group">
                  <div className="mb-5 p-3 rounded-full bg-slate-50 group-hover:bg-breaker-orange/10 transition-colors">
                    <item.icon className="w-8 h-8 text-breaker-orange" />
                  </div>
                  <h4 className="font-mono text-xs font-bold text-deep-slate mb-2 uppercase tracking-widest">{item.title}</h4>
                  <p className="text-xs text-slate-500 font-medium">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Serving Area */}
        <section id="serving-area" className="px-4 py-24 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="w-full relative border-4 border-deep-slate bg-slate-900 rounded-sm overflow-hidden industrial-shadow aspect-square md:aspect-video lg:aspect-square">
                <iframe
                  src="https://maps.google.com/maps?q=Gosberton%20Breakers%20LTD,%20Spalding,%20United%20Kingdom,%20PE11%204JL&t=&z=9&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-none grayscale opacity-85 hover:grayscale-0 focus:grayscale-0 transition-all duration-500"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Gosberton Breakers Collection Area Map"
                />
              </div>
              
              <div className="bg-slate-50 border border-slate-200 p-5 rounded-sm">
                <h4 className="font-mono text-xs font-bold text-deep-slate uppercase tracking-wider mb-2 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-breaker-orange rounded-full"></span>
                  Active Dispatch Coverage Range
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  We collect vehicles of any age or visual condition within a <strong>50-mile boundary ring</strong> of our Gosberton Yard. Special rapid towing priority is assigned to salvage, parts-heavy, and premium luxury runner profiles across our primary eastern and coastal sectors.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-3xl md:text-5xl font-extrabold text-deep-slate mb-6 tracking-tight">Serving Lincolnshire & High-Value Coastal Sectors</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed font-medium">
                Located at Gosberton Breakers LTD, Spalding (PE11 4JL), we actively provide <strong>FREE scrap car collection, car salvage, and auto recycling services</strong> across an extensive 50-mile radius. We focus particularly on South & East Lincolnshire plus the premium coastal towns and Fens:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Sector 1 */}
                <div className="space-y-4">
                  <h3 className="font-mono text-xs font-bold text-breaker-orange uppercase tracking-widest border-b pb-2 border-slate-200">
                    EAST LINCOLNSHIRE COAST & WOLDS
                  </h3>
                  <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm font-semibold text-slate-700">
                    {['Spalding', 'Boston', 'Skegness', 'Louth', 'Horncastle', 'Woodhall Spa', 'Coningsby', 'Spilsby', 'Alford', 'Mablethorpe', 'Sutterton', 'Pinchbeck'].map((town) => (
                      <div key={town} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-deep-slate rounded-full shrink-0"></div>
                        <span>{town}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sector 2 */}
                <div className="space-y-4">
                  <h3 className="font-mono text-xs font-bold text-breaker-orange uppercase tracking-widest border-b pb-2 border-slate-200">
                    WEST NORFOLK, FENS & SOUTH KEYS
                  </h3>
                  <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm font-semibold text-slate-700">
                    {['King\'s Lynn', 'Wisbech', 'Fakenham', 'Hunstanton', 'Downham Market', 'Sutton Bridge', 'Long Sutton', 'Sandringham', 'Holbeach', 'Bourne', 'Stamford', 'Sleaford'].map((town) => (
                      <div key={town} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-deep-slate rounded-full shrink-0"></div>
                        <span>{town}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* High-Impact Postcodes Segment */}
              <div className="border border-slate-200/60 bg-slate-50/50 p-6 rounded-sm space-y-3">
                <h4 className="font-mono text-[11px] font-black tracking-widest text-deep-slate uppercase border-b pb-2 border-slate-200">
                  ⚡ HIGH-VALUATION DISPATCH POSTCODES
                </h4>
                <div className="flex flex-wrap gap-2">
                  {['PE11', 'PE12', 'PE13', 'PE14', 'PE20', 'PE21', 'PE22', 'PE30', 'PE31', 'PE32', 'PE33', 'PE34', 'PE35', 'PE36', 'PE37', 'PE38', 'LN9', 'LN10', 'LN11', 'LN12', 'LN13', 'NG34'].map((pc) => (
                    <span key={pc} className="inline-block bg-white text-deep-slate font-mono text-xs font-bold px-2.5 py-1.5 border border-slate-200 rounded-sm hover:border-breaker-orange hover:text-breaker-orange transition-colors cursor-default">
                      {pc}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] text-slate-500 leading-normal">
                  Live response within these target areas: we guarantee instant payment transfers and issue DVLA Certificates of Destruction on-site.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-slate-50 py-24 border-t-2 border-slate-200">
          <div className="px-4 max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-extrabold text-deep-slate mb-6 tracking-tight">Frequently Asked Questions</h2>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto font-medium">
                Everything you need to know about our local scrap car collection and car recycling process.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div 
                    key={idx} 
                    className="border-2 border-slate-200 bg-white transition-all overflow-hidden [content-visibility:auto]"
                    style={{ boxShadow: isOpen ? '4px 4px 0px 0px #111827' : '2px 2px 0px 0px rgba(17,24,39,0.1)' }}
                  >
                    <button 
                      onClick={() => toggleFaq(idx)}
                      className="w-full text-left px-6 py-5 flex justify-between items-center gap-4 hover:bg-slate-50/50 transition-colors focus:outline-none"
                    >
                      <span className="text-lg font-bold text-deep-slate tracking-tight">
                        {faq.question}
                      </span>
                      <span className="shrink-0 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-deep-slate">
                        {isOpen ? (
                          <Minus className="w-4 h-4 text-breaker-orange stroke-[3]" />
                        ) : (
                          <Plus className="w-4 h-4 text-deep-slate stroke-[3]" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 pt-2 border-t border-slate-100 text-slate-600 leading-relaxed font-medium text-[15px]">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full px-4 py-16 bg-deep-slate text-white border-t-4 border-breaker-orange">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <div className="mb-12 flex flex-col items-center text-center">
            <span className="text-3xl md:text-4xl font-black text-breaker-orange mb-4 tracking-tighter uppercase">GOSBERTON BREAKERS</span>
            <p className="text-slate-400 text-lg max-w-sm">Quality recycled car parts and scrap services in Spalding, Lincolnshire.</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-12 font-mono text-xs font-bold uppercase tracking-widest items-center">
            <button 
              onClick={() => setShowPrivacy(true)} 
              className="text-slate-400 hover:text-breaker-orange transition-colors focus:outline-none cursor-pointer"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => setShowTerms(true)} 
              className="text-slate-400 hover:text-breaker-orange transition-colors focus:outline-none cursor-pointer"
            >
              Terms of Service
            </button>
            <button 
              onClick={() => setShowQuoteForm(true)} 
              className="text-slate-400 hover:text-breaker-orange transition-colors focus:outline-none cursor-pointer"
            >
              Scrap My Car
            </button>
            <a 
              href="https://www.ebay.co.uk/str/gosbertonbreakers" 
              target="_blank" 
              rel="noreferrer" 
              className="text-slate-400 hover:text-breaker-orange transition-colors cursor-pointer"
            >
              Used Parts
            </a>
            <a 
              href="https://www.facebook.com/profile.php?id=61572638289954" 
              target="_blank" 
              rel="noreferrer"
              className="text-slate-400 hover:text-breaker-orange transition-colors flex items-center gap-2"
              aria-label="Follow us on Facebook"
            >
              <Facebook className="w-5 h-5" />
              <span>Facebook</span>
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-4xl border-y-2 border-white/5 py-12 mb-10">
            <div className="text-center md:text-left space-y-3">
              <h5 className="text-breaker-orange font-black text-sm uppercase tracking-widest mb-6">CONTACT US</h5>
              <p className="text-slate-400 flex items-center justify-center md:justify-start gap-3">
                <MapPin className="w-5 h-5 text-breaker-orange shrink-0" /> Gosberton Breakers LTD, Spalding, United Kingdom, PE11 4JL
              </p>
              <p className="text-slate-400 flex items-center justify-center md:justify-start gap-3">
                <Phone className="w-5 h-5 text-breaker-orange shrink-0" /> +44 7737 335911
              </p>
              <p className="text-slate-400 truncate flex items-center justify-center md:justify-start gap-3">
                <Headphones className="w-5 h-5 text-breaker-orange shrink-0" /> gosbertonbreakersltd@gmail.com
              </p>
            </div>
            <div className="text-center md:text-right space-y-3">
              <h5 className="text-breaker-orange font-black text-sm uppercase tracking-widest mb-6">BUSINESS INFO</h5>
              <p className="text-slate-400">CRN: 14746390</p>
              <p className="text-slate-400">VAT: GB 469874714</p>
              <p className="text-slate-400 italic">Registered in England & Wales</p>
            </div>
          </div>
          <p className="font-mono text-[10px] text-slate-500 text-center tracking-widest">© 2016-2026 GOSBERTON BREAKERS LTD. VAT REGISTERED.</p>
        </div>
      </footer>

      {/* Bottom Nav (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 bg-deep-slate border-t-2 border-breaker-orange shadow-2xl">
        {[
          { icon: Home, label: 'Home', action: () => window.scrollTo({ top: 0, behavior: 'smooth' }), active: true },
          { icon: Car, label: 'Scrap', action: () => setShowQuoteForm(true) },
          { icon: Settings2, label: 'Parts', action: () => window.open('https://www.ebay.co.uk/str/gosbertonbreakers', '_blank') },
          { icon: MapPin, label: 'Area', action: () => {
              const el = document.getElementById('serving-area');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
          } },
        ].map((item, idx) => (
          <button 
            key={idx} 
            onClick={item.action}
            className={`flex flex-col items-center justify-center gap-1 transition-all ${item.active ? 'bg-breaker-orange text-white rounded-xl px-4 py-1 -translate-y-1 shadow-lg' : 'text-slate-400'}`}
          >
            <item.icon className="w-6 h-6" />
            <span className="font-mono text-[10px] font-bold uppercase">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* FAB (Mobile Only) - Opens the Quote form page */}
      <button 
        onClick={() => setShowQuoteForm(true)}
        className="md:hidden fixed right-6 bottom-24 bg-breaker-orange text-white w-14 h-14 rounded-full flex items-center justify-center shadow-[0_10px_20px_-5px_rgba(217,93,34,0.5)] border-2 border-deep-slate active:scale-95 transition-all z-40 cursor-pointer"
        aria-label="Get Instant Quote"
      >
        <Plus className="w-8 h-8 font-bold" />
      </button>

      {/* Modals for legal compliance documents */}
      <PrivacyPolicy isOpen={showPrivacy} onClose={() => setShowPrivacy(false)} />
      <TermsOfService isOpen={showTerms} onClose={() => setShowTerms(false)} />
      <QuoteForm isOpen={showQuoteForm} onClose={() => setShowQuoteForm(false)} initialRegistration={registration} />
    </div>
  );
}
