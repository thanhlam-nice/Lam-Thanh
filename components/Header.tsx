import React from 'react';
import { NAV_LINKS } from '../constants';

interface HeaderProps {
  toggleDarkMode: () => void;
  currentPage: string;
  navigateTo: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ toggleDarkMode, currentPage, navigateTo }) => {
  return (
    <header className="bg-tan-light dark:bg-zinc-900 text-white py-4 px-6 md:px-12 fixed w-full top-0 z-50 shadow-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center cursor-pointer" onClick={() => navigateTo('home')}>
          <div className="font-display text-2xl italic font-bold tracking-widest text-white leading-none">
            <span className="text-3xl">Nam Son</span>
            <span className="text-sm font-sans font-light block tracking-[0.3em] uppercase -mt-1 ml-1 not-italic">Design</span>
          </div>
        </div>
        <nav className="hidden md:flex space-x-6 text-sm font-medium uppercase tracking-wide">
            <a
              className={`transition-colors cursor-pointer ${currentPage === 'home' ? 'text-white font-bold border-b-2 border-white pb-1' : 'hover:text-primary-dark dark:hover:text-primary'}`}
              onClick={() => navigateTo('home')}
            >
              Trang chủ
            </a>
            <a
              className={`transition-colors cursor-pointer ${currentPage === 'about' ? 'text-white font-bold border-b-2 border-white pb-1' : 'hover:text-primary-dark dark:hover:text-primary'}`}
              onClick={() => navigateTo('about')}
            >
              Giới thiệu
            </a>
            <a className="hover:text-primary-dark dark:hover:text-primary transition-colors cursor-pointer">Công trình thực tế</a>
            <a className="hover:text-primary-dark dark:hover:text-primary transition-colors cursor-pointer">Dự án</a>
            <a className="hover:text-primary-dark dark:hover:text-primary transition-colors cursor-pointer">Tư vấn thiết kế</a>
            <a className="hover:text-primary-dark dark:hover:text-primary transition-colors cursor-pointer">Liên hệ</a>
        </nav>
        <div className="flex items-center space-x-4">
          <button className="material-symbols-outlined text-white hover:text-gray-200">search</button>
          <button
            className="p-1 rounded-full hover:bg-white/10"
            onClick={toggleDarkMode}
          >
            <span className="material-icons text-xl">brightness_4</span>
          </button>
          <button className="md:hidden material-symbols-outlined text-white">menu</button>
        </div>
      </div>
    </header>
  );
};

export default Header;