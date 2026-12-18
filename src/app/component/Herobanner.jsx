import Image from 'next/image';
import React from 'react';

const Herobanner = () => {
    return (
        <div className='mt-9'>
            <div className="carousel w-full">
                <div id="slide1" className="carousel-item relative w-full">
                    <Image
                        alt="Tailwind CSS slide example"
                        src="https://www.batabd.com/cdn/shop/files/Up-to-30_-off-5-web-banner.jpg?v=1796555738&width=1920"
                        className="w-full"
                        width={1200}
                        height={500} />
                    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                        <a href="#slide4" className="btn btn-circle">❮</a>
                        <a href="#slide2" className="btn btn-circle">❯</a>
                    </div>
                </div>
                <div id="slide2" className="carousel-item relative w-full">
                    <Image
                        alt="Tailwind CSS slide example"
                        src="https://www.batabd.com/cdn/shop/files/SF-2026-new-web-banner.jpg?v=1793609380&width=1920"
                        className="w-full"
                        width={1200}
                        height={500} />
                    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                        <a href="#slide1" className="btn btn-circle">❮</a>
                        <a href="#slide3" className="btn btn-circle">❯</a>
                    </div>
                </div>
                <div id="slide3" className="carousel-item relative w-full">
                    <Image
                        alt="Tailwind CSS slide example"
                        src="https://www.batabd.com/cdn/shop/files/Bata-bd-GV-web-banner.jpg?v=1793609898&width=1920"
                        className="w-full"
                        width={1200}
                        height={500} />
                    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                        <a href="#slide2" className="btn btn-circle">❮</a>
                        <a href="#slide4" className="btn btn-circle">❯</a>
                    </div>
                </div>
                <div id="slide4" className="carousel-item relative w-full">
                    <Image
                        alt="Tailwind CSS slide example"
                        src="https://www.batabd.com/cdn/shop/files/BTS-2026-web-banner_jpg.jpg?v=1796722780&width=1920"
                        className="w-full"
                        width={1200}
                        height={500} />
                    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                        <a href="#slide3" className="btn btn-circle">❮</a>
                        <a href="#slide1" className="btn btn-circle">❯</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Herobanner;