'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { sampleImages } from '@/lib/data';

interface ImageItem {
  id: string;
  url: string;
  alt: string;
}

export function GalleryWidget() {
  const [images, setImages] = useState<ImageItem[]>(sampleImages);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const scrollAmount = 320; 
      scrollContainerRef.current.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const scrollAmount = 320; // Width of one image card + gap
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleAddImage = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const newImage: ImageItem = {
        id: Date.now().toString(),
        url: URL.createObjectURL(file),
        alt: `Uploaded image ${images.length + 1}`
      };
      setImages(prev => [...prev, newImage]);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollLeft();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollRight();
    }
  };

  
  useEffect(() => {
    return () => {
      images.forEach(img => {
        if (img.url.startsWith('blob:')) {
          URL.revokeObjectURL(img.url);
        }
      });
    };
  }, [images]);

  return (
    <Card className="w-full bg-[#2A2A2A] border-0 shadow-2xl shadow-black/20 rounded-[24px] p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[#EAEAEA] text-xl font-semibold">Gallery</h2>
        <div className="flex items-center gap-3">
          <Button
            onClick={handleAddImage}
            size="sm"
            className="bg-[#3A3A3A] text-white hover:bg-[#404040] rounded-[8px] px-8 py-3 h-11 text-sm font-medium uppercase tracking-wide transition-all duration-200 hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-[#EAEAEA]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#2A2A2A] shadow-[inset_-1px_-1px_2px_rgba(0,0,0,0.4),inset_1px_1px_2px_rgba(255,255,255,0.05)] hover:shadow-[inset_-1px_-1px_3px_rgba(0,0,0,0.5),inset_1px_1px_3px_rgba(255,255,255,0.08)] active:shadow-[inset_1px_1px_2px_rgba(0,0,0,0.4),inset_-1px_-1px_2px_rgba(255,255,255,0.05)]"
          >
            <Plus className="w-4 h-4 mr-2" />
            + ADD IMAGE
          </Button>
          <div className="flex gap-2">
            <Button
              onClick={scrollLeft}
              variant="ghost"
              size="sm"
              className="w-10 h-10 rounded-full bg-transparent hover:bg-[#404040] text-[#B5B5B5] hover:text-[#EAEAEA] transition-all duration-200 hover:scale-105 focus-visible:ring-2 focus-visible:ring-[#EAEAEA]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#2A2A2A]"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              onClick={scrollRight}
              variant="ghost"
              size="sm"
              className="w-10 h-10 rounded-full bg-transparent hover:bg-[#404040] text-[#B5B5B5] hover:text-[#EAEAEA] transition-all duration-200 hover:scale-105 focus-visible:ring-2 focus-visible:ring-[#EAEAEA]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#2A2A2A]"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EAEAEA]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#2A2A2A] rounded-lg"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {images.map((image, index) => (
          <motion.div
            key={image.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="flex-shrink-0"
          >
            <Card className="w-[300px] h-[200px] bg-[#1E1E1E] border-0 rounded-[16px] overflow-hidden group cursor-pointer hover:shadow-xl hover:shadow-black/30 transition-all duration-300 hover:scale-105">
              <div className="relative w-full h-full">
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
    </Card>
  );
}
