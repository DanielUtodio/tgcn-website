import React from 'react';
import { Link } from 'react-router-dom';
import { FOOTER_SECTIONS } from '../../constants/footer';
import { FiMail, FiPhone, FiLinkedin, FiInstagram, FiFacebook, FiYoutube } from 'react-icons/fi';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1A2238] text-white pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Brand/Bio Column (Spans 4/12) */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="text-xl font-bold tracking-tight italic">the God Chasers Nations</h3>
            <p className="text-gray-400 text-sm max-w-xs leading-relaxed">
              A global leadership movement raising purpose-driven leaders for nations.
            </p>
            <div className="flex gap-4 text-gray-400">
              <FiLinkedin className="hover:text-white cursor-pointer transition" />
              <FiInstagram className="hover:text-white cursor-pointer transition" />
              <FiFacebook className="hover:text-white cursor-pointer transition" />
              <FiYoutube className="hover:text-white cursor-pointer transition" />
            </div>
          </div>

          {/* Dynamic Link Columns (Spans 5/12) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-8">
            {FOOTER_SECTIONS.map((section) => (
              <div key={section.title}>
                <h4 className="font-bold text-sm mb-6 uppercase tracking-widest text-gray-200">
                  {section.title}
                </h4>
                <ul className="space-y-4">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link 
                        to={link.href} 
                        className="text-gray-400 text-sm hover:text-white transition"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Static Contact Column (Spans 3/12) */}
          <div className="lg:col-span-3">
            <h4 className="font-bold text-sm mb-6 uppercase tracking-widest text-gray-200">
              Contact
            </h4>
            <div className="space-y-4 text-sm text-gray-400">
              <a href="mailto:info@gcnations.org" className="flex items-center gap-3 hover:text-white transition">
                <FiMail className="text-blue-500" /> info@gcnations.org
              </a>
              <p className="flex items-center gap-3 hover:text-white transition cursor-pointer">
                <FiPhone className="text-blue-500" /> +234 902 089 3117
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-[11px] text-gray-500">
          <p>© 2026 God Chasers Nations. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0 uppercase font-semibold">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms of Service</Link>
            <Link to="/conduct" className="hover:text-white">Code of Conduct</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;