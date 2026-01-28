import { ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: 1,
      title: "Search engine optimization",
      description:
        "Boost your online visibility with our comprehensive SEO strategies.",
    },
    {
      id: 2,
      title: "Pay-per-click advertising",
      description:
        "Maximize your ROI with targeted PPC campaigns that deliver results.",
    },
  ];

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <div className="inline-block bg-primary rounded-full px-4 py-2 mb-6">
            <span className="text-sm font-semibold text-dark">Services</span>
          </div>
          <p className="text-base md:text-lg text-dark">
            Explore our comprehensive digital marketing services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div key={service.id} className="border border-light rounded-2xl p-8">
              <h3 className="text-xl font-semibold text-dark mb-4">
                {service.title}
              </h3>
              <p className="text-dark/70 mb-6">{service.description}</p>
              <button className="flex items-center gap-2 text-dark font-medium">
                <span>Learn more</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
