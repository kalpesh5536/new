export default function Clients() {
  const clients = [
    { name: "Amazon", logo: "Amazon" },
    { name: "Dribbble", logo: "Dribbble" },
    { name: "HubSpot", logo: "HubSpot" },
    { name: "Notion", logo: "Notion" },
    { name: "Netflix", logo: "Netflix" },
    { name: "Zoom", logo: "Zoom" },
  ];

  return (
    <section className="w-full bg-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <p className="text-center text-dark font-medium text-sm md:text-base mb-12 opacity-70">
          Trusted by leading companies
        </p>

        {/* Logo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-12 items-center justify-center">
          {clients.map((client) => (
            <div
              key={client.name}
              className="flex items-center justify-center h-16 md:h-20 grayscale opacity-60 hover:opacity-100 transition-opacity duration-300"
            >
              {/* Logo SVGs */}
              {client.name === "Amazon" && (
                <svg
                  viewBox="0 0 120 40"
                  className="w-28 h-auto"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <text
                    x="10"
                    y="28"
                    fontSize="24"
                    fontWeight="bold"
                    fill="#191A23"
                    fontFamily="Arial"
                  >
                    Amazon
                  </text>
                </svg>
              )}

              {client.name === "Dribbble" && (
                <svg
                  viewBox="0 0 120 40"
                  className="w-28 h-auto"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="20" cy="20" r="12" fill="#191A23" opacity="0.8" />
                  <text
                    x="38"
                    y="28"
                    fontSize="20"
                    fontWeight="bold"
                    fill="#191A23"
                    fontFamily="Arial"
                  >
                    Dribbble
                  </text>
                </svg>
              )}

              {client.name === "HubSpot" && (
                <svg
                  viewBox="0 0 120 40"
                  className="w-28 h-auto"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <text
                    x="10"
                    y="28"
                    fontSize="20"
                    fontWeight="bold"
                    fill="#191A23"
                    fontFamily="Arial"
                  >
                    HubSpot
                  </text>
                </svg>
              )}

              {client.name === "Notion" && (
                <svg
                  viewBox="0 0 120 40"
                  className="w-28 h-auto"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect x="10" y="12" width="12" height="16" fill="#191A23" />
                  <text
                    x="28"
                    y="28"
                    fontSize="20"
                    fontWeight="bold"
                    fill="#191A23"
                    fontFamily="Arial"
                  >
                    Notion
                  </text>
                </svg>
              )}

              {client.name === "Netflix" && (
                <svg
                  viewBox="0 0 120 40"
                  className="w-28 h-auto"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <text
                    x="10"
                    y="28"
                    fontSize="22"
                    fontWeight="900"
                    fill="#191A23"
                    fontFamily="Arial"
                    letterSpacing="-2"
                  >
                    NETFLIX
                  </text>
                </svg>
              )}

              {client.name === "Zoom" && (
                <svg
                  viewBox="0 0 120 40"
                  className="w-28 h-auto"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="18" cy="20" r="10" fill="#191A23" opacity="0.8" />
                  <text
                    x="34"
                    y="28"
                    fontSize="20"
                    fontWeight="bold"
                    fill="#191A23"
                    fontFamily="Arial"
                  >
                    Zoom
                  </text>
                </svg>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
