import React from 'react';
import { VIDEOS } from '../constants';
import SectionTitle from './SectionTitle';

const VideoChannel: React.FC = () => {
  return (
    <section className="py-16 bg-background-light dark:bg-background-dark">
      <div className="container mx-auto px-4">
        <SectionTitle 
          title="NAM SƠN DESIGN - CHANNEL" 
          subtitle="Ghé thăm kênh của Nam Sơn Design để cập nhật những bí kíp về Thiết kế - Trang trí nội thất cực chất"
          lightBackground={false}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VIDEOS.map((video) => (
            <div key={video.id} className="flex flex-col">
              <div className="relative overflow-hidden aspect-video w-full">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${video.videoId}`}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <h3 className="mt-4 text-center font-bold text-gray-800 dark:text-gray-200 text-lg uppercase font-serif italic">
                {video.title}
              </h3>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <a
            className="inline-block bg-primary hover:bg-primary-dark text-white text-sm font-semibold py-3 px-8 uppercase tracking-widest transition-colors shadow-sm"
            href="#"
          >
            Xem thêm bài viết
          </a>
        </div>
      </div>
    </section>
  );
};

export default VideoChannel;