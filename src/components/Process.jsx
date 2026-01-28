import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function Process() {
  const [openIndex, setOpenIndex] = useState(0);

  const steps = [
    {
      id: 1,
      number: "01",
      title: "Consultation",
      description:
        "We begin by understanding your business goals, target audience, and current digital presence. Our team conducts a thorough analysis of your industry landscape and competitive positioning.",
    },
    {
      id: 2,
      number: "02",
      title: "Research and Strategy Development",
      description:
        "Based on our findings, we develop a comprehensive digital marketing strategy tailored to your unique needs and objectives.",
    },
    {
      id: 3,
      number: "03",
      title: "Implementation",
      description:
        "We execute the strategy across all digital channels, ensuring consistent branding and messaging throughout your campaigns.",
    },
    {
      id: 4,
      number: "04",
      title: "Monitoring and Optimization",
      description:
        "We continuously track performance metrics and optimize campaigns to maximize ROI and achieve your business goals.",
    },
  ];

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          {/* Green Pill Label */}
          <div className="inline-block bg-primary rounded-full px-4 py-2 mb-6">
            <span className="text-sm font-semibold text-dark">Our Working Process</span>
          </div>

          {/* Subtitle */}
          <p className="text-base md:text-lg text-dark max-w-2xl">
            We follow a proven methodology to deliver exceptional results for our clients.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`rounded-xl border-2 overflow-hidden transition-all duration-200 ${
                openIndex === index
                  ? "bg-primary border-primary"
                  : "bg-white border-light hover:border-dark/30"
              }`}
            >
              {/* Accordion Header */}
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full px-6 md:px-8 py-6 flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-6 flex-1">
                  {/* Number Badge */}
                  <div
                    className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0 ${
                      openIndex === index
                        ? "bg-dark/20 text-dark"
                        : "bg-light text-dark"
                    }`}
                  >
                    {step.number}
                  </div>

                  {/* Title */}
                  <h3
                    className={`text-lg md:text-xl font-semibold ${
                      openIndex === index ? "text-dark" : "text-dark"
                    }`}
                  >
                    {step.title}
                  </h3>
                </div>

                {/* Plus/Minus Icon */}
                <div className="flex-shrink-0 ml-4">
                  {openIndex === index ? (
                    <Minus className="w-6 h-6 text-dark" />
                  ) : (
                    <Plus className="w-6 h-6 text-dark group-hover:text-dark/70" />
                  )}
                </div>
              </button>

              {/* Accordion Content */}
              {openIndex === index && (
                <div className="px-6 md:px-8 pb-6 border-t-2 border-dark/10">
                  <p className="text-dark/80 leading-relaxed text-base">
                    {step.description}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
