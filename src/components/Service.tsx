 "use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const Service = () => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLDivElement | null>(null);
  const [thumbX, setThumbX] = useState(0);

  const updateThumb = useCallback(() => {
    const el = scrollRef.current;
    const track = trackRef.current;
    const thumb = thumbRef.current;
    if (!el) return;
    if (!track || !thumb) return;
    const trackWidth = track.clientWidth;
    const thumbWidth = thumb.clientWidth;
    const maxThumb = trackWidth - thumbWidth;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setThumbX(0);
      return;
    }
    const next = (el.scrollLeft / maxScroll) * maxThumb;
    setThumbX(Math.max(0, Math.min(maxThumb, next)));
  }, []);

  useEffect(() => {
    updateThumb();
    const onResize = () => updateThumb();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [updateThumb]);

  const handleWheel = useCallback(
    (e: React.WheelEvent<HTMLDivElement>) => {
      const el = scrollRef.current;
      if (!el) return;
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (delta !== 0) {
        el.scrollLeft += delta;
        e.preventDefault();
        e.stopPropagation();
        updateThumb();
      }
    },
    [updateThumb]
  );
  return (
    <section className="w-full bg-white">
      <div className="relative w-full px-5 py-12 sm:px-8 sm:py-16 lg:px-[112px] lg:py-[137px]">
        <div className="flex w-full flex-col items-center gap-12 sm:gap-16 lg:gap-[193px]">
          <div className="flex w-full max-w-[1218px] flex-col items-start gap-8 sm:gap-10 lg:flex-row lg:items-start lg:gap-[202px]">
            <div className="flex w-full max-w-[625px] flex-col items-start gap-6 sm:gap-8 lg:gap-[58px]">
              <p
                className="text-[20px] leading-[140%] text-[#262626] sm:text-[26px] lg:text-[36px]"
                style={{ fontFamily: "Oakes Grotesk, sans-serif", fontWeight: 500 }}
              >
                Experience our expert solutions tailored to enhance your business
                with top-tier design, development, and animation.
              </p>
              <button
                className="h-[44px] rounded-full bg-[#1253ED] px-[18px] text-[14px] leading-[18px] text-[#FAFAFA] sm:h-[48px] sm:px-[20px] sm:text-[16px] sm:leading-[19px]"
                style={{ fontFamily: "Manrope, sans-serif", fontWeight: 600 }}
              >
                Start Your Project
              </button>
            </div>

            <div className="flex w-full max-w-[337px] flex-col items-start gap-6 sm:gap-8 lg:gap-[35px]">
              <div
                className="flex flex-col items-start gap-[26px] text-[#171717]"
                style={{ fontFamily: "Oakes Grotesk, sans-serif", fontWeight: 700 }}
              >
                <span className="text-[32px] leading-[120%] tracking-[-0.01em] sm:text-[40px] lg:text-[52px]">
                  UI &amp; UX
                </span>
                <span className="text-[32px] leading-[120%] tracking-[-0.01em] sm:text-[40px] lg:text-[52px]">
                  Development
                </span>
                <span className="text-[32px] leading-[120%] tracking-[-0.01em] sm:text-[40px] lg:text-[52px]">
                  Blockchain
                </span>
              </div>
            </div>
          </div>

          <div className="flex w-full max-w-[1218px] flex-col items-start gap-8 sm:gap-10 lg:gap-[59px]">
            <div className="relative w-full">
              <div
                ref={scrollRef}
                onWheel={handleWheel}
                onScroll={updateThumb}
                className="flex w-full gap-4 overflow-x-auto scrollbar-hidden sm:gap-5 lg:gap-[20px]"
                style={{
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                  overscrollBehavior: "contain",
                }}
              >
                <div className="relative h-[220px] w-[80vw] max-w-[1012px] flex-none overflow-hidden rounded-[16px] bg-[#E1E1E1] sm:h-[340px] sm:w-[70vw] lg:h-[569.25px] lg:w-[1012px] lg:rounded-[21.2076px]">
                  <Image
                    src="/Image1.jpg"
                    alt="Service preview 1"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>

                <div className="relative h-[220px] w-[80vw] max-w-[1012px] flex-none overflow-hidden rounded-[16px] bg-[#F5F5F5] sm:h-[340px] sm:w-[70vw] lg:h-[569.25px] lg:w-[1012px] lg:rounded-[21.2076px]">
                  <Image
                    src="/Image2.jpg"
                    alt="Service preview 2"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div
                ref={trackRef}
                className="mt-6 h-[6px] w-full rounded-full bg-[#EDEDED] sm:mt-8 lg:mt-[59px] lg:h-[7px]"
              >
                <div
                  ref={thumbRef}
                  className="h-[6px] w-[120px] rounded-full bg-[#CFCFCF] sm:w-[200px] lg:h-[7px] lg:w-[292.54px]"
                  style={{ transform: `translateX(${thumbX}px)` }}
                />
              </div>
            </div>

            <div className="flex w-full flex-col items-center gap-6 sm:gap-8 lg:gap-[20px]">
              <p
                className="text-[16px] leading-[150%] tracking-[-0.02em] text-[#171717] sm:text-[18px] lg:text-[22px]"
                style={{ fontFamily: "Manrope, sans-serif", fontWeight: 700 }}
              >
                Our Partners
              </p>
              <div className="flex w-full max-w-[1058px] flex-wrap items-center justify-center gap-8 sm:gap-12 lg:gap-[162px]">
                <Image src="/Partner1.png" alt="Partner 1" width={102} height={74} className="grayscale" />
                <Image src="/Partner2.png" alt="Partner 2" width={143} height={52} className="grayscale" />
                <Image src="/Partner3.png" alt="Partner 3" width={120} height={72} className="grayscale" />
                <Image src="/Partner4.png" alt="Partner 4" width={139} height={41} className="grayscale" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Service;
