
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-dark-card border-t border-dark-border mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          {/* Brand Section */}
          <div className="text-center md:text-left">
            <Link to="/" className="flex items-center space-x-2 justify-center md:justify-start mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-blue"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              <span className="text-xl font-bold text-white">Data Seller Pro</span>
            </Link>
            <p className="text-sm text-gray-400">Your trusted source for quality data.</p>
          </div>

          {/* Contact Information */}
          <div className="text-center md:text-left">
            <h3 className="text-white font-semibold mb-3">Contact Us</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <p className="flex items-center justify-center md:justify-start gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                <a href="mailto:abhileshjha12@gmail.com" className="hover:text-brand-blue transition-colors">abhileshjha12@gmail.com</a>
              </p>
              <p className="flex items-center justify-center md:justify-start gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                <a href="tel:+918920390650" className="hover:text-brand-blue transition-colors">+91-8920390650</a>
              </p>
              <p className="text-gray-500 text-xs mt-2">Managed by: ABHILESH KUMAR JHA</p>
            </div>
          </div>

          {/* Legal Links */}
          <div className="text-center md:text-right">
            <h3 className="text-white font-semibold mb-3">Legal</h3>
            <div className="flex flex-col space-y-2">
              <Link to="/privacy-policy" className="text-gray-400 hover:text-brand-blue transition-colors text-sm">Privacy Policy</Link>
              <Link to="/terms-and-conditions" className="text-gray-400 hover:text-brand-blue transition-colors text-sm">Terms & Conditions</Link>
              <Link to="/refund-policy" className="text-gray-400 hover:text-brand-blue transition-colors text-sm">Refund Policy</Link>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-dark-border pt-6 text-center">
          <p className="text-sm text-gray-400">&copy; {currentYear} Data Seller Pro. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
