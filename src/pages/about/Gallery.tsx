import React from 'react';

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
}

const images: GalleryImage[] = [
  // --- SET 1: Big Left, 2 Stacked Right (Equal Widths) ---
  { id: 1, src: '/assets/gallery/img1.jpg', alt: 'Moment 1' },
  { id: 2, src: '/assets/gallery/img2.jpg', alt: 'Moment 2' },
  { id: 3, src: '/assets/gallery/img3.jpg', alt: 'Moment 3' },
  
  // --- SET 2: Three Side-by-Side ---
  { id: 4, src: '/assets/gallery/img4.jpg', alt: 'Moment 4' },
  { id: 5, src: '/assets/gallery/img5.jpg', alt: 'Moment 5' },
  { id: 6, src: '/assets/gallery/img6.jpg', alt: 'Moment 6' },
  
  // --- SET 3: 2 Stacked Left, Big Right (Equal Widths) ---
  { id: 7, src: '/assets/gallery/img7.jpg', alt: 'Moment 7' },
  { id: 8, src: '/assets/gallery/img8.jpg', alt: 'Moment 8' },
  { id: 9, src: '/assets/gallery/img9.jpg', alt: 'Moment 9' },
  
  // --- SET 4: Three Side-by-Side ---
  { id: 10, src: '/assets/gallery/img10.jpg', alt: 'Moment 10' },
  { id: 11, src: '/assets/gallery/img11.jpg', alt: 'Moment 11' },
  { id: 12, src: '/assets/gallery/img12.jpg', alt: 'Moment 12' },
  
  // --- SET 5: 2 Stacked Left, Big Right (Equal Widths) ---
  { id: 13, src: '/assets/gallery/img13.jpg', alt: 'Moment 13' },
  { id: 14, src: '/assets/gallery/img14.jpg', alt: 'Moment 14' },
  { id: 15, src: '/assets/gallery/img15.jpg', alt: 'Moment 15' },
];

const Gallery: React.FC = () => {
  return (
    <div className="bg-[#FAFBFD] min-h-screen py-20 px-4 md:px-8 lg:px-16 animate-fadeIn">
      {/* Title Header */}
      <div className="max-w-7xl mx-auto mb-16 text-center">
        <span className="text-[10px] font-black tracking-[0.25em] text-[#1A2238]/60 uppercase">
          Moments in Time
        </span>
        <h1 className="text-4xl md:text-5xl font-black italic uppercase tracking-tight text-[#1A2238] mt-2">
          Our Gallery
        </h1>
        <div className="w-12 h-1 bg-[#1A2238] mx-auto mt-6 rounded-full" />
      </div>

      {/* Grid Container */}
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* ================= SET 1 ================= */}
        {/* Left: 1 Big (105vh) | Right: 2 Stacked (Equal Width, Half Height) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-auto md:h-[105vh]">
          {/* Big Image (Takes up exactly half the width) */}
          <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm h-[50vh] md:h-full">
            <img 
              src={images[0].src} 
              alt={images[0].alt} 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
            />
          </div>
          {/* Two Stacked Images (Equal width to the left, taking half height each) */}
          <div className="grid grid-rows-2 gap-6 h-[50vh] md:h-full">
            <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
              <img 
                src={images[1].src} 
                alt={images[1].alt} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
              <img 
                src={images[2].src} 
                alt={images[2].alt} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
              />
            </div>
          </div>
        </div>

        {/* ================= SET 2 ================= */}
        {/* Three Equal Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {images.slice(3, 6).map((img) => (
            <div key={img.id} className="aspect-[4/3] overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
              />
            </div>
          ))}
        </div>

        {/* ================= SET 3 ================= */}
        {/* Left: 2 Stacked | Right: 1 Big (105vh, Equal Widths) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-auto md:h-[105vh]">
          {/* Two Stacked Images (Left) */}
          <div className="grid grid-rows-2 gap-6 h-[50vh] md:h-full order-2 md:order-1">
            <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
              <img 
                src={images[6].src} 
                alt={images[6].alt} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
              <img 
                src={images[7].src} 
                alt={images[7].alt} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
              />
            </div>
          </div>
          {/* Big Image (Right) */}
          <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm h-[50vh] md:h-full order-1 md:order-2">
            <img 
              src={images[8].src} 
              alt={images[8].alt} 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
            />
          </div>
        </div>

        {/* ================= SET 4 ================= */}
        {/* Three Equal Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {images.slice(9, 12).map((img) => (
            <div key={img.id} className="aspect-[4/3] overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
              />
            </div>
          ))}
        </div>

        {/* ================= SET 5 ================= */}
        {/* Left: 2 Stacked | Right: 1 Big (105vh, Equal Widths) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-auto md:h-[105vh]">
          {/* Two Stacked Images (Left) */}
          <div className="grid grid-rows-2 gap-6 h-[50vh] md:h-full order-2 md:order-1">
            <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
              <img 
                src={images[12].src} 
                alt={images[12].alt} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
              <img 
                src={images[13].src} 
                alt={images[13].alt} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
              />
            </div>
          </div>
          {/* Big Image (Right) */}
          <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm h-[50vh] md:h-full order-1 md:order-2">
            <img 
              src={images[14].src} 
              alt={images[14].alt} 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Gallery;