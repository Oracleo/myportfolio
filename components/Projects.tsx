'use client';

import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { ChevronLeft, ChevronRight, GitBranch, ExternalLink } from 'lucide-react';
import { projects } from '@/data/projects';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import type { Swiper as SwiperType } from 'swiper';

export default function Projects() {
  const [swiperRef, setSwiperRef] = useState<SwiperType | null>(null);

  const handlePrev = () => {
    swiperRef?.slidePrev();
  };

  const handleNext = () => {
    swiperRef?.slideNext();
  };

  return (
    <section id="projects" className="py-20 px-6 bg-gradient-to-b from-transparent via-green-500/5 to-transparent">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-mono font-bold text-white mb-4">
          <span className="text-cyan-400">&lt;</span>Projects
          <span className="text-cyan-400">&gt;</span>
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-green-400 mb-12" />

        <div className="relative">
          <Swiper
            onSwiper={setSwiperRef}
            modules={[Navigation, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              768: {
                slidesPerView: 1,
              },
              1024: {
                slidesPerView: 1,
              },
            }}
            pagination={{ clickable: true, dynamicBullets: true }}
            className="pb-16"
          >
            {projects.map((project) => (
              <SwiperSlide key={project.id}>
                <div className="bg-black/40 border border-green-400/20 rounded-xl overflow-hidden hover:border-green-400/60 transition-all duration-300 backdrop-blur-sm group">
                  <div className="grid md:grid-cols-2 gap-6 p-8 h-full">
                    {/* Image placeholder */}
                    <div className="flex items-center justify-center bg-gradient-to-br from-green-400/10 to-cyan-400/10 rounded-lg min-h-80 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-green-400/5 to-cyan-400/5 group-hover:from-green-400/20 group-hover:to-cyan-400/20 transition-all duration-300" />
                      <div className="text-center relative z-10">
                        <div className="text-6xl mb-4">🔒</div>
                        <div className="text-gray-400 font-mono text-sm">{project.title}</div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col justify-between">
                      <div>
                        <h3 className="text-2xl md:text-3xl font-mono font-bold text-white mb-4">
                          {project.title}
                        </h3>
                        <p className="text-gray-300 text-base leading-relaxed mb-6">
                          {project.description}
                        </p>

                        {/* Technologies */}
                        <div className="mb-6">
                          <div className="text-sm font-mono text-cyan-400 mb-3">Technologies:</div>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech, i) => (
                              <span
                                key={i}
                                className="px-3 py-1 bg-green-400/10 border border-green-400/30 rounded text-green-400 text-xs font-mono hover:border-green-400 transition-colors"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Links */}
                      <div className="flex gap-4">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 border border-green-400 text-green-400 hover:bg-green-400 hover:text-black transition-all duration-300 rounded font-mono text-sm font-bold"
                          >
                            <GitBranch size={16} />
                            Code
                          </a>
                        )}
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-400 to-green-400 text-black rounded font-mono text-sm font-bold hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300"
                          >
                            <ExternalLink size={16} />
                            Live
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation */}
          <div className="flex justify-between items-center mt-8">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full border border-green-400 text-green-400 hover:bg-green-400 hover:text-black transition-all duration-300 hover:shadow-lg hover:shadow-green-400/50"
              aria-label="Previous project"
            >
              <ChevronLeft size={24} />
            </button>
            <div className="text-center text-gray-400 font-mono text-sm">
              Use arrow keys to navigate projects
            </div>
            <button
              onClick={handleNext}
              className="p-3 rounded-full border border-green-400 text-green-400 hover:bg-green-400 hover:text-black transition-all duration-300 hover:shadow-lg hover:shadow-green-400/50"
              aria-label="Next project"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
