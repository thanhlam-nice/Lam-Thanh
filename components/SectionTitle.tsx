import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  lightBackground?: boolean;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, lightBackground = true }) => {
  return (
    <div className={`text-center ${subtitle ? 'mb-12' : 'py-16 bg-background-light dark:bg-background-dark'}`}>
      {subtitle && <div className="hidden"></div>}
      <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 dark:text-gray-100 uppercase tracking-widest relative inline-block pb-4">
        {title}
        <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-0.5 bg-primary"></span>
      </h2>
      {subtitle && (
        <p className="mt-4 text-gray-500 dark:text-gray-400 text-sm italic">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;