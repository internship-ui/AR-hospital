import React from 'react';
import {
  Activity,
  MapPin,
  Phone,
  Mail,
  Clock,
  Calendar,
  ShieldCheck,
  ChevronRight,
  Heart,
  MessageCircle
} from 'lucide-react';
import { PageRoute, HospitalInfo } from '../types';
import hospitalLogo from '../assets/ar-hospital-logo.png';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  hospitalInfo: HospitalInfo;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, hospitalInfo }) => {
  const emergencyPhone = hospitalInfo.contact.emergencyNumberPlaceholder.replace(/[^0-9+]/g, '') || '+919008994827';
  const officialPhone = hospitalInfo.contact.officialPhonePlaceholder.replace(/[^0-9+]/g, '') || '+919008994827';

  const departmentsList = [
    'Orthopaedics',
    'General Surgery',
    'Paediatrics',
    'Intensive Care Unit (ICU)',
    'OMFS Surgery',
    'Neurosurgery',
    'Physiotherapy',
    'Urology',
    'Gynecology',
    'Dermatology',
    'General Medicine',
    'ENT'
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t-4 border-hospital-maroon-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">

          {/* Column 1: Hospital Overview */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-13 h-13 rounded-full overflow-hidden bg-white border border-slate-600 shadow-sm flex items-center justify-center flex-shrink-0" style={{ width: '52px', height: '52px', boxShadow: '0 0 0 2px rgba(130,1,65,0.3)' }}>
                <img
                  src={hospitalLogo}
                  alt="AR Hospital Logo - Healing Hands"
                  className="w-[140%] h-[140%] object-cover object-top"
                  style={{ marginTop: '-10%' }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = './ar-hospital-logo.png';
                  }}
                />
              </div>
              <div>
                <div className="flex items-center">
                  <span className="text-xl font-black text-white tracking-tight">AR </span>
                  <span className="text-xl font-black text-rose-300 ml-1.5">HOSPITAL</span>
                </div>
                <span className="text-[10px] font-bold text-hospital-pink-300 uppercase tracking-widest block">
                  HEALING HANDS • ಎ ಆರ್ ಆಸ್ಪತ್ರೆ
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              AR Hospital is committed to delivering state-of-the-art medical excellence, clinical compassion, and patient-first healthcare across specialized inpatient and outpatient care units.
            </p>

            <div className="p-3.5 rounded-xl bg-slate-800/90 border border-slate-700/80 space-y-1">
              <span className="text-[11px] font-bold text-red-400 uppercase tracking-wider block">
                24/7 Immediate Emergency Service
              </span>
              <a
                href={`tel:${emergencyPhone}`}
                className="text-lg font-black text-white hover:text-red-300 transition-colors flex items-center"
              >
                <Phone className="w-4 h-4 mr-2 text-red-400" />
                {hospitalInfo.contact.emergencyNumberPlaceholder}
              </a>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('appointments')}
                className="inline-flex items-center text-xs font-bold text-white bg-gradient-to-r from-hospital-maroon-600 to-hospital-maroon-700 hover:from-hospital-maroon-700 hover:to-hospital-maroon-800 px-4 py-2.5 rounded-xl transition-all shadow-soft-maroon"
              >
                <Calendar className="w-3.5 h-3.5 mr-1.5" />
                Book Consultation Online
              </button>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Quick Navigation
            </h3>
            <ul className="space-y-2 text-xs">
              {[
                { label: 'Home Page', page: 'home' as PageRoute },
                { label: 'About AR Hospital', page: 'about' as PageRoute },
                { label: 'Clinical Departments', page: 'departments' as PageRoute },
                { label: 'Medical Specialists & Doctors', page: 'doctors' as PageRoute },
                { label: 'Hospital Services & Facilities', page: 'services' as PageRoute },
                { label: 'Book an Appointment', page: 'appointments' as PageRoute },
                { label: 'Contact Us & Directions', page: 'contact' as PageRoute },
                { label: 'Staff & Admin Portal', page: 'admin' as PageRoute },
              ].map((link) => (
                <li key={link.page}>
                  <button
                    onClick={() => {
                      onNavigate(link.page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="flex items-center text-slate-400 hover:text-hospital-pink-300 transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5 mr-1.5 text-hospital-maroon-400" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Medical Departments */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Departments & Specialities
            </h3>
            <ul className="grid grid-cols-1 gap-1.5 text-xs text-slate-400">
              {departmentsList.map((dept) => (
                <li key={dept} className="flex items-center truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-hospital-maroon-400 mr-2 flex-shrink-0"></span>
                  <button
                    onClick={() => {
                      onNavigate('departments');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-white transition-colors truncate text-left"
                  >
                    {dept}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Hospital Contact & Hours
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-hospital-maroon-400 mt-0.5 flex-shrink-0" />
                <a
                  href={hospitalInfo.address.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {hospitalInfo.address.streetPlaceholder}, {hospitalInfo.address.cityStatePlaceholder}
                </a>
              </div>

              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-hospital-maroon-400 flex-shrink-0" />
                <a
                  href={`tel:${officialPhone}`}
                  className="hover:text-white transition-colors"
                >
                  {hospitalInfo.contact.officialPhonePlaceholder}
                </a>
              </div>

              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-hospital-maroon-400 flex-shrink-0" />
                <a
                  href={`mailto:${hospitalInfo.contact.emailPlaceholder}`}
                  className="hover:text-white transition-colors"
                >
                  {hospitalInfo.contact.emailPlaceholder}
                </a>
              </div>

              <div className="pt-2 border-t border-slate-800/80 space-y-3">
                <div className="text-[11px] text-slate-400">
                  Emergency, ICU & Pharmacy open 24/7 round-the-clock.
                </div>

                {/* Social & WhatsApp Direct Links */}
                <div className="flex items-center space-x-2.5 pt-1">
                  <a
                    href={hospitalInfo.socialLinks?.facebook || 'https://www.facebook.com/p/A-R-Hospital-Mysuru-61582836706001/'}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="AR Hospital on Facebook"
                    aria-label="Facebook"
                    className="w-9 h-9 rounded-lg bg-[#1877F2] hover:brightness-110 hover:scale-105 text-white flex items-center justify-center transition-all shadow-md"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                    </svg>
                  </a>

                  <a
                    href={hospitalInfo.socialLinks?.instagram || 'https://www.instagram.com/ar_hospital_mysuru'}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="AR Hospital on Instagram"
                    aria-label="Instagram"
                    style={{ background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)' }}
                    className="w-9 h-9 rounded-lg hover:brightness-110 hover:scale-105 text-white flex items-center justify-center transition-all shadow-md"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.25-2.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z" />
                    </svg>
                  </a>

                  {hospitalInfo.contact.whatsAppEnabled && (
                    <a
                      href={`https://wa.me/${hospitalInfo.contact.whatsAppNumberPlaceholder}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Chat with AR Hospital on WhatsApp"
                      aria-label="WhatsApp"
                      className="h-9 px-3.5 rounded-lg bg-[#25D366] hover:bg-[#1ebe5d] hover:scale-105 text-white transition-all shadow-md flex items-center space-x-1.5 text-xs font-bold"
                    >
                      <svg className="w-4 h-4 fill-current flex-shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.82 14.12c-.25.7-1.44 1.33-1.99 1.41-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.93-4.3-5.08-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.38.79-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.16 1.36 2.46 1.51.3.15.48.13.66-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.08.12.08.7-.17 1.4z" />
                      </svg>
                      <span>WhatsApp</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div className="text-center md:text-left">
            <p>© {new Date().getFullYear()} AR Hospital. All rights reserved.</p>
            <p className="text-[11px] text-slate-600 mt-0.5">
              Notice: Information, doctor schedules, and department availability are subject to verified administrative confirmation.
            </p>
          </div>

          <div className="flex items-center space-x-6 text-slate-400">
            <button
              onClick={() => onNavigate('contact')}
              className="hover:text-hospital-pink-300 transition-colors"
            >
              Emergency Helpline
            </button>
            <span>•</span>
            <button
              onClick={() => onNavigate('appointments')}
              className="hover:text-hospital-pink-300 transition-colors"
            >
              Online Consultation
            </button>
            <span>•</span>
            <button
              onClick={() => onNavigate('admin')}
              className="hover:text-hospital-pink-300 transition-colors flex items-center"
            >
              <ShieldCheck className="w-3 h-3 mr-1" />
              Staff Login
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
