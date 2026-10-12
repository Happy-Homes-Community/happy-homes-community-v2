"use client";

import React, { useState, useEffect } from 'react';

import type { CarouselImage } from '@/app/lib/carouselImages';

const TIME_INTERVAL = 10 * 1000;

// The carousel is always landscape (3:2 on phones, 16:9 above), whatever the screen or its
// orientation. Its width is capped so the frame stays within ~half the screen height.
// On large screens the whole hero is at least one screen tall (viewport minus navbar and section
// padding), so Our Mission only appears once the visitor scrolls. Spare height goes to the welcome
// banner (flex-1), which centres its text, so the carousel keeps its landscape shape.
// On mobile the hero is just its natural height and does not stretch.
// Layout (all screen sizes): teal welcome banner on top, image carousel overlapping its lower
// edge so the two blend into each other while staying visually separate.
export default function HeroCarousel({ images }: { images: CarouselImage[] }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto-play the carousel every TIME_INTERVAL milliseconds.
    useEffect(() => {
        const timer = setInterval(() => {
            if (images.length > 1) setCurrentIndex((prev) => (prev + 1) % images.length);
        }, TIME_INTERVAL);

        return () => clearInterval(timer);
    }, [currentIndex, images.length]);

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    return (
        <div className="w-full flex flex-col lg:min-h-[calc(100svh-7rem-3rem)]">

            {/* Welcome banner: the first thing visitors read */}
            <div className="flex-1 flex flex-col justify-center bg-gradient-to-br from-neutral to-[#1d4d49] text-neutral-content rounded-3xl shadow-lg px-6 md:px-12 pt-8 md:pt-10 pb-16 md:pb-20 text-center">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 md:mb-8">
                    <span className="block text-xl md:text-2xl lg:text-3xl font-semibold text-secondary mb-4 md:mb-6">
                        Welcome to
                    </span>
                    <span className="underline decoration-primary decoration-4 md:decoration-[6px] underline-offset-[10px]">
                        Happy Homes Community
                    </span>
                </h1>
                <p className="text-lg md:text-xl lg:text-2xl text-neutral-content/90 max-w-3xl mx-auto leading-relaxed">
                    Empowering families with care, support, and community connection.
                </p>
            </div>

            {/* Image carousel (images only), overlapping the banner's lower edge. Hidden if the folder is empty. */}
            {images.length > 0 && (
            <div className="relative z-10 flex flex-col -mt-10 md:-mt-12 mx-auto w-[min(calc(100%-1.5rem),calc(48svh*3/2))] md:w-[min(calc(100%-4rem),calc(48svh*16/9))]">
                <div className="relative w-full aspect-[3/2] md:aspect-[16/9] rounded-3xl overflow-hidden shadow-xl ring-4 ring-base-100 group bg-black">
                    {images.map(({ src, alt }, index) => (
                        <div
                            key={index}
                            className={`absolute inset-0 transition-opacity duration-1000 ${
                                index === currentIndex ? 'opacity-100' : 'opacity-0'
                            }`}
                        >
                            <img
                                src={src}
                                alt={alt}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    ))}

                    {/* Navigation Controls (always visible on touch screens, on hover for desktop) */}
                    {images.length > 1 && (<>
                    <button
                        onClick={prevSlide}
                        aria-label="Previous slide"
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white w-10 h-10 rounded-full md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity z-20 flex items-center justify-center backdrop-blur-sm"
                    >
                        ❮
                    </button>
                    <button
                        onClick={nextSlide}
                        aria-label="Next slide"
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white w-10 h-10 rounded-full md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity z-20 flex items-center justify-center backdrop-blur-sm"
                    >
                        ❯
                    </button>
                    </>)}
                </div>

                {/* Slide Indicators (below the images) */}
                {images.length > 1 && (
                <div className="flex-none flex justify-center gap-2 mt-4">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`h-2 rounded-full transition-all ${
                                index === currentIndex ? 'bg-primary w-8' : 'bg-primary/30 w-2 hover:bg-primary/60'
                            }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
                )}
            </div>
            )}
        </div>
    );
}
