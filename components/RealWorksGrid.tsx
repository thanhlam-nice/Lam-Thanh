import React from 'react';
import { REAL_WORKS } from '../constants';
import SectionTitle from './SectionTitle';

const RealWorksGrid: React.FC = () => {
  return (
    <section className="bg-surface-light dark:bg-surface-dark py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
           <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 dark:text-gray-100 uppercase tracking-widest relative inline-block pb-4">
              NAM SƠN DESIGN - HÌNH ẢNH THỰC TẾ
              <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-0.5 bg-primary"></span>
           </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {REAL_WORKS.map((work) => (
            <div key={work.id} className="group bg-white dark:bg-zinc-800 shadow-md hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden aspect-video">
                <img
                  alt={work.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  src={work.image}
                />
                {work.hasViewOverlay && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="bg-white/80 dark:bg-black/80 px-4 py-2 text-xs uppercase tracking-widest font-bold">
                      View
                    </span>
                  </div>
                )}
              </div>
              <div className="p-6 text-center">
                <h3 className="text-sm font-bold uppercase text-gray-800 dark:text-gray-200 mb-2">
                  {work.title}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">{work.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <a
            className="inline-block bg-primary hover:bg-primary-dark text-white text-sm font-semibold py-3 px-8 uppercase tracking-widest transition-colors shadow-sm"
            href="#"
          >
            Xem thêm công trình
          </a>
        </div>
      </div>
    </section>
  );
};

export default RealWorksGrid;