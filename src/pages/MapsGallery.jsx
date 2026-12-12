import { ExternalLink, Map } from "lucide-react";

function MapsGallery() {
  const maps = [
    {
      id: 1,
      title: "Fields of Gold – Canola Distribution",
      description:
        "Mapping canola cultivation patterns across the Canadian Prairies, exploring agricultural distribution and regional variations.",
      image: "/maps/Canola_Distributions.jpg",
      category: "Agricultural Cartography",
    },
    {
      id: 2,
      title: "Land Cover Classification",
      description:
        "Land cover classification and spatial visualization using remote sensing and GIS techniques.",
      image: "/maps/landcover-classification.jpg",
      category: "Remote Sensing",
    },
  ];

  return (
    <main className="min-h-screen bg-white pt-32 text-gray-900 transition-colors duration-300 dark:bg-gray-950 dark:text-gray-100">
      {/* Header */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-4 flex items-center gap-2 text-(--secondary) dark:text-(--secondary-dark)">
          <Map size={20} />
          <span className="text-sm font-semibold uppercase tracking-widest">
            My Work
          </span>
        </div>

        <h1 className="mb-5 text-4xl font-bold sm:text-5xl">
          Maps{" "}
          <span className="text-(--secondary) dark:text-(--secondary-dark)">
            Gallery
          </span>
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-gray-600 dark:text-gray-400 sm:text-lg">
          A collection of maps and geospatial visualizations showcasing my work
          in cartography, spatial analysis, and remote sensing.
        </p>
      </section>

      {/* Maps Gallery */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {maps.map((item) => (
            <article
              key={item.id}
              className="
                group overflow-hidden rounded-2xl
                border border-gray-200 bg-white
                transition-all duration-300
                hover:-translate-y-1 hover:shadow-xl
                dark:border-gray-800 dark:bg-gray-900
              "
            >
              {/* Map Image */}
              <a
                href={item.image}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden bg-gray-100 dark:bg-gray-800"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="
                    aspect-[4/3] w-full object-contain
                    transition-transform duration-500
                    group-hover:scale-[1.02]
                  "
                />
              </a>

              {/* Map Details */}
              <div className="p-6">
                <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-wider text-(--secondary) dark:text-(--secondary-dark)">
                  {item.category}
                </span>

                <h2
                  className="
                  mb-3 text-xl font-semibold
                  transition-colors duration-300
                  group-hover:text-(--secondary)
                  dark:group-hover:text-(--secondary-dark)
                "
                >
                  {item.title}
                </h2>

                <p className="mb-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {item.description}
                </p>

                <a
                  href={item.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex items-center gap-2
                    text-sm font-semibold
                    text-gray-700 transition-colors
                    hover:text-(--secondary)
                    dark:text-gray-300
                    dark:hover:text-(--secondary-dark)
                  "
                >
                  View Full Map
                  <ExternalLink size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default MapsGallery;
