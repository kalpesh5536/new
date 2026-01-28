import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(1);

  const handlePrev = () => {
    setCurrentSlide(currentSlide === 1 ? 3 : currentSlide - 1);
  };

  const handleNext = () => {
    setCurrentSlide(currentSlide === 3 ? 1 : currentSlide + 1);
  };

  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* LEFT COLUMN - TEXT */}
          <div className="space-y-8">
            <div className="space-y-6">
              {/* Main Heading - Exact line breaks */}
              <h1 className="text-5xl md:text-6xl font-bold text-black leading-tight">
                Navigating the<br />
                digital landscape<br />
                for success
              </h1>

              {/* Description Text - Exact wording */}
              <p className="text-base md:text-lg text-black/70 leading-relaxed max-w-xl">
                Our digital marketing agency helps businesses grow and succeed
                online through a range of services including SEO, PPC, social
                media marketing, and content creation.
              </p>
            </div>

            {/* Primary CTA Button */}
            <button className="px-8 py-4 bg-black text-white rounded-lg font-medium hover:bg-black/90 transition-all duration-200">
              Book a consultation
            </button>
          </div>

          {/* RIGHT COLUMN - ILLUSTRATION */}
          <div className="relative h-96 md:h-full min-h-96 flex items-center justify-center">
            {/* SVG Illustration */}
            <svg
              viewBox="0 0 500 500"
              className="w-full h-full max-w-md"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Orbit Lines - Black curved elliptical lines */}
              <ellipse
                cx="250"
                cy="250"
                rx="180"
                ry="140"
                stroke="black"
                strokeWidth="2"
                opacity="0.3"
              />
              <ellipse
                cx="250"
                cy="250"
                rx="120"
                ry="90"
                stroke="black"
                strokeWidth="2"
                opacity="0.2"
              />

              {/* Main Megaphone */}
              <g transform="translate(250, 280)">
                {/* Megaphone Body - White with black outline */}
                <ellipse
                  cx="0"
                  cy="-10"
                  rx="45"
                  ry="25"
                  fill="white"
                  stroke="black"
                  strokeWidth="2"
                />

                {/* Megaphone Cone - Green inner */}
                <path
                  d="M -40 -20 L -60 -80 L 60 -80 L 40 -20 Z"
                  fill="#B9FF66"
                  stroke="black"
                  strokeWidth="2"
                />

                {/* Megaphone Handle - Black */}
                <rect
                  x="35"
                  y="8"
                  width="40"
                  height="18"
                  rx="4"
                  fill="black"
                />

                {/* Sound waves from megaphone */}
                <path
                  d="M 70 -30 Q 95 -50 120 -30"
                  stroke="#B9FF66"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M 75 5 Q 105 -15 130 5"
                  stroke="#B9FF66"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>

              {/* Floating Black Circle with Heart Icon */}
              <g transform="translate(130, 120)">
                <circle cx="0" cy="0" r="32" fill="black" />
                {/* Heart Icon - White */}
                <path
                  d="M 0 -3 C -6 -9 -12 -6 -12 0 C -12 8 0 15 0 15 C 0 15 12 8 12 0 C 12 -6 6 -9 0 -3"
                  fill="white"
                />
              </g>

              {/* Floating Green Circle with Share Icon */}
              <g transform="translate(370, 140)">
                <circle cx="0" cy="0" r="32" fill="#B9FF66" />
                {/* Share Icon - Black */}
                <g transform="translate(-5, -5)">
                  <circle cx="2" cy="2" r="2" fill="black" />
                  <circle cx="12" cy="2" r="2" fill="black" />
                  <circle cx="7" cy="10" r="2" fill="black" />
                  <line
                    x1="3"
                    y1="3"
                    x2="6"
                    y2="8"
                    stroke="black"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="11"
                    y1="3"
                    x2="8"
                    y2="8"
                    stroke="black"
                    strokeWidth="1.5"
                  />
                </g>
              </g>

              {/* Floating Black Circle with Play Icon */}
              <g transform="translate(380, 320)">
                <circle cx="0" cy="0" r="32" fill="black" />
                {/* Play Icon - White */}
                <polygon
                  points="0,-7 10,0 0,7"
                  fill="white"
                  transform="translate(2, 0)"
                />
              </g>

              {/* Floating Green Circle with Location Pin Icon */}
              <g transform="translate(140, 360)">
                <circle cx="0" cy="0" r="32" fill="#B9FF66" />
                {/* Location Pin - Black */}
                <g transform="translate(0, -2)">
                  <path
                    d="M 0 -8 C -4 -8 -6 -6 -6 -2 C -6 2 0 6 0 6 C 0 6 6 2 6 -2 C 6 -6 4 -8 0 -8"
                    fill="black"
                  />
                  <circle cx="0" cy="-2" r="1.5" fill="white" />
                </g>
              </g>

              {/* Star shapes - Black */}
              <g>
                <polygon points="80,80 85,92 98,92 88,100 93,112 80,104 67,112 72,100 62,92 75,92" fill="black" opacity="0.4" />
                <polygon points="420,100 423,108 432,108 425,113 428,121 420,116 412,121 415,113 408,108 417,108" fill="black" opacity="0.3" />
              </g>
            </svg>
          </div>
        </div>

          </div>
        </section>
        //  </div>
    //   </div>
    // </section>
  );
}
