import React from 'react';
import { PROJECTS } from '../constants';
import SectionTitle from './SectionTitle';

const ProjectsGrid: React.FC = () => {
  return (
    <>
      <SectionTitle title="NAM SƠN DESIGN - DỰ ÁN THIẾT KẾ MỚI NHẤT" />
      <section className="container mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <div key={project.id} className="relative group cursor-pointer overflow-hidden aspect-[4/3]">
              <img
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src={project.image}
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              </div>
              <div className="absolute bottom-8 left-0 right-0 text-center">
                <div className="inline-block bg-white/90 dark:bg-black/80 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-gray-800 dark:text-white shadow-sm">
                  {project.title}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <a
            className="inline-block bg-primary hover:bg-primary-dark text-white text-sm font-semibold py-3 px-8 uppercase tracking-widest transition-colors shadow-sm"
            href="#"
          >
            Xem thêm dự án
          </a>
        </div>
      </section>
    </>
  );
};

export default ProjectsGrid;