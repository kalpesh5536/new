import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      quote:
        "Positivus transformed our digital presence and drove exceptional growth. Their strategic approach and attention to detail made all the difference in our success.",
      name: "John Smith",
      title: "Marketing Director at XYZ Corp",
    },
    {
      id: 2,
      quote:
        "Working with Positivus was a game-changer for our business. They understood our goals and delivered results that exceeded our expectations.",
      name: "Sarah Johnson",
      title: "CEO at Tech Innovations Inc",
    },
    {
      id: 3,
      quote:
        "The team's expertise and professionalism are unmatched. We've seen significant improvements in our online visibility and customer engagement.",
      name: "Michael Chen",
      title: "Founder at Digital Solutions",
    },
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  return (
    <section className="w-full bg-dark py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            What Our Clients Say
          </h2>
          <p className="text-white/70 text-base md:text-lg max-w-2xl">
            Hear from businesses that have transformed with our digital marketing solutions.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {/* Cards Container */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`rounded-2xl p-8 md:p-10 border-2 transition-all duration-300 ${
                  index === activeIndex
                    ? "bg-dark border-primary shadow-lg shadow-primary/20 scale-105 md:scale-100"
                    : "bg-dark/50 border-dark/30"
                }`}
              >
                {/* Quote */}
                <p className="text-white text-base md:text-lg leading-relaxed mb-8">
                  "{testimonial.quote}"
                </p>

                {/* Name and Title */}
                <div className="pt-6 border-t border-white/10">
                  <p className="text-white font-semibold text-base">
                    {testimonial.name}
                  </p>
                  <p className="text-white/60 text-sm">
                    {testimonial.title}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-4 mt-12">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full border-2 border-white/30 text-white hover:border-primary hover:text-primary transition-all duration-200"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Indicator Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? "bg-primary w-8"
                      : "bg-white/30 hover:bg-white/60"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3 rounded-full border-2 border-white/30 text-white hover:border-primary hover:text-primary transition-all duration-200"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
