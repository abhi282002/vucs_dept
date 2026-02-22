'use client';

import Image from 'next/image';
import React, { useEffect, useState } from 'react';

// const images = [
//   {
//     src: '/slider/tech1.jpg',
//     alt: 'Event Alumni Networking',
//   },
//   {
//     src: '/slider/tech2.jpg',
//     alt: 'Event Alumni Networking',
//   },
//   {
//     src: '/slider/tech3.jpg',
//     alt: 'Event Alumni Networking',
//   },
// ];

const AutomaticImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setCurrentIndex((prev) => (prev + 1) % images.length);
  //   }, 3000);
  //   return () => clearInterval(interval);
  // }, []);

  return (
    <div className="w-[500px] h-[460px]  relative overflow-hidden">
      <div
        className="flex h-full"
        // style={{
        //   transform: `translateX(${currentIndex * -500}px)`,
        // }}
      >
        {/* {images.map((img, idx) => (
          <div key={idx} className="w-[500px] h-[500px] shrink-0">
            <Image
              src={img.src}
              alt={img.alt}
              width={500}
              height={500}
              className="object-cover"
            />
          </div>
        ))} */}
        <Image
          src="/dept/front.jpg"
          alt="Event Alumni Networking"
          width={500}
          height={500}
          className="object-fill w-[500px] h-[460px]"
        />
      </div>
    </div>
  );
};

export default AutomaticImageSlider;
