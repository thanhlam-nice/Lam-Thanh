import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-tan-light dark:bg-zinc-900 text-white py-16 px-6 text-center md:text-left transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
        <div className="space-y-4 w-full md:w-auto">
          <div className="font-display text-4xl italic font-bold tracking-widest text-white mb-6 flex flex-col items-center md:items-start">
              <span>Nam Son</span>
              <span className="text-sm font-sans font-light block tracking-[0.3em] uppercase -mt-2 ml-1 not-italic">Design</span>
          </div>
          <h4 className="font-bold uppercase text-xs tracking-widest mt-6">Công ty Cổ Phần Nam Sơn Design</h4>
          <p className="text-xs opacity-90">81/26 Hồ Văn Huê, Phường 9, Quận Phú Nhuận</p>
          <p className="text-xs opacity-90">TP.HCM, Việt Nam</p>
          <p className="text-xs opacity-90">Email: namson.design@gmail.com</p>
          <p className="text-xs opacity-90">Phone: 0833 500 373</p>
        </div>
        <div className="space-y-4 w-full md:w-auto flex flex-col items-center md:items-start">
          <h4 className="font-bold uppercase text-xs tracking-widest">Fanpage Nam Sơn Design</h4>
          <div className="w-full md:w-64 h-32 bg-white/20 rounded flex items-center justify-center text-xs">
              Facebook Page Plugin Placeholder
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center text-xs opacity-70">
        <p>© 2023 Nam Sơn Design. All Rights Reserved.</p>
        <div className="flex items-center space-x-2 mt-4 md:mt-0">
          <span>Protected by</span>
          <div className="border border-white px-1 font-bold">DMCA</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;