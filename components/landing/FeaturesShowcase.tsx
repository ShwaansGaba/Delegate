"use client";

import React from "react";
import { ScrollPop } from "@/components/ui/ScrollPop";
import { getAssetUrl } from "@/lib/registrationLinks";
import { PLATFORM_FEATURES } from "@/lib/content";

const WAVE_PATHS = [
  {
    fill: "M0,38 C240,10 480,66 720,38 C960,10 1200,62 1440,34 L1440,80 L0,80 Z",
    line: "M0,38 C240,10 480,66 720,38 C960,10 1200,62 1440,34",
  },
  {
    fill: "M0,30 C320,68 640,8 960,42 C1160,62 1320,22 1440,36 L1440,80 L0,80 Z",
    line: "M0,30 C320,68 640,8 960,42 C1160,62 1320,22 1440,36",
  },
  {
    fill: "M0,44 C260,14 540,58 840,26 C1080,4 1280,54 1440,30 L1440,80 L0,80 Z",
    line: "M0,44 C260,14 540,58 840,26 C1080,4 1280,54 1440,30",
  },
];

const BG_CURVES = [
  "M-80,80 C280,220 560,10 960,140 C1220,225 1380,90 1520,170",
  "M1520,90 C1120,250 760,20 340,180 C120,260 -40,110 -100,190",
  "M-80,190 C320,40 680,270 1080,110 C1280,30 1420,180 1520,120",
  "M1520,170 C1140,20 740,240 320,90 C110,15 -40,190 -100,120",
];

export function WavyDottedDivider({
  topColor,
  bottomColor,
  variant = 0,
}: {
  topColor: string;
  bottomColor: string;
  variant?: number;
}) {
  const wave = WAVE_PATHS[variant % WAVE_PATHS.length];
  return (
    <div
      style={{ backgroundColor: topColor }}
      className="w-full overflow-hidden leading-none select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="w-full h-12 sm:h-16 block"
      >
        <path d={wave.fill} fill={bottomColor} />
        <path
          d={wave.line}
          fill="none"
          stroke="#1560BD"
          strokeOpacity="0.32"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="2 12"
          className="animate-dash-flow"
        />
      </svg>
    </div>
  );
}

export function FeaturesShowcase({
  bottomTransitionColor = "#FFFFFF",
}: {
  bottomTransitionColor?: string;
}) {
  return (
    <section id="features" className="relative bg-[#F2F7FE] text-[#0B1B33] overflow-hidden">
      {/* Features Section Header */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-10 sm:pb-14">
        <ScrollPop>
          <div className="max-w-3xl">
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-[#0B1B33] tracking-tight">
              Features built for conference week
            </h2>
            <p className="text-lg sm:text-xl text-neutral-700 mt-4 leading-relaxed">
              Save your secretariat hours of sorting, payment checking, and WhatsApp follow ups.
            </p>
          </div>
        </ScrollPop>
      </div>

      {/* One-by-One Full-Width Feature Sections */}
      <div className="relative z-10">
        {PLATFORM_FEATURES.map((feature, index) => {
          const prevColor = index === 0 ? "#F2F7FE" : PLATFORM_FEATURES[index - 1].bgColor;
          const bgCurve = BG_CURVES[index % BG_CURVES.length];
          return (
            <React.Fragment key={feature.id}>
              <WavyDottedDivider
                topColor={prevColor}
                bottomColor={feature.bgColor}
                variant={index}
              />

              <div
                style={{ backgroundColor: feature.bgColor }}
                className="relative w-full py-12 sm:py-20 overflow-hidden"
              >
                {/* Large, low-opacity light-blue curvy dashed line in the background */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
                  viewBox="0 0 1440 320"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d={bgCurve}
                    fill="none"
                    stroke="#4E95EE"
                    strokeOpacity="0.22"
                    strokeWidth="4"
                    strokeDasharray="22 16"
                    strokeLinecap="round"
                    className="animate-dash-flow-reverse"
                  />
                </svg>

                <ScrollPop delayMs={60}>
                  <div
                    className={`relative z-10 max-w-6xl mx-auto px-4 sm:px-6 flex flex-col ${
                      feature.reverse ? "lg:flex-row-reverse" : "lg:flex-row"
                    } items-center gap-8 sm:gap-10 lg:gap-14`}
                  >
                    {/* Feature Copy */}
                    <div className="flex-1 lg:max-w-[46%]">
                      <div className="font-heading font-extrabold text-2xl text-[#1560BD]">
                        {feature.number}
                      </div>
                      <h3 className="font-heading font-extrabold text-2xl sm:text-4xl lg:text-[42px] text-[#0B1B33] mt-2 sm:mt-3 leading-tight">
                        {feature.title}
                      </h3>
                      <p className="text-base sm:text-lg text-[#1F3554] mt-4 sm:mt-5 leading-relaxed">
                        {feature.description}
                      </p>
                      <p className="text-base font-heading font-bold text-[#1560BD] mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-[#1560BD]/20">
                        {feature.note}
                      </p>
                    </div>

                    {/* Feature Illustration with Faded Borders */}
                    <div className="w-full lg:w-[54%] flex items-center justify-center">
                      <img
                        src={getAssetUrl(feature.image)}
                        alt={feature.imageAlt}
                        style={{
                          borderRadius: "15%",
                          maskImage:
                            "linear-gradient(to right, transparent 0%, black 11%, black 89%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 11%, black 89%, transparent 100%)",
                          WebkitMaskImage:
                            "linear-gradient(to right, transparent 0%, black 11%, black 89%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 11%, black 89%, transparent 100%)",
                          maskComposite: "intersect",
                          WebkitMaskComposite: "source-in",
                        }}
                        className="w-auto max-w-full max-h-[340px] sm:max-h-[460px] object-contain"
                      />
                    </div>
                  </div>
                </ScrollPop>
              </div>
            </React.Fragment>
          );
        })}

        <WavyDottedDivider
          topColor={PLATFORM_FEATURES[PLATFORM_FEATURES.length - 1].bgColor}
          bottomColor={bottomTransitionColor}
          variant={2}
        />
      </div>
    </section>
  );
}
