import SolarMap from "../components/SolarMap";
import CodeShowcase from "../components/CodeShowcase";

function SolarProject() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-950">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <span
          className="
            text-sm
            font-semibold
            uppercase
            tracking-[0.2em]
            text-(--secondary)
            dark:text-(--secondary-dark)
          "
        >
          ArcGIS Maps SDK for JavaScript
        </span>

        <h1
          className="
            mt-4
            text-4xl
            font-bold
            tracking-tight
            text-gray-900
            dark:text-white
            md:text-6xl
          "
        >
          Residential Solar Energy Analysis
        </h1>

        <p
          className="
            mt-5
            max-w-3xl
            text-lg
            leading-8
            text-gray-600
            dark:text-gray-400
          "
        >
          An interactive Web GIS application for exploring residential rooftop
          solar potential across Calgary, Alberta.
        </p>
      </section>

      {/* Interactive ArcGIS Map */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <div
          className="
            h-[650px]
            overflow-hidden
            rounded-2xl
            border
            border-gray-200
            bg-gray-100
            shadow-xl
            dark:border-gray-800
            dark:bg-gray-900
          "
        >
          <SolarMap />
        </div>

        <CodeShowcase
          title="SolarMap.jsx"
          code={`import { useEffect, useRef, useState } from "react";
import "@arcgis/map-components/components/arcgis-map";
import "@arcgis/map-components/components/arcgis-search";
import "@arcgis/map-components/components/arcgis-home";
import "@arcgis/map-components/components/arcgis-zoom";
import "@arcgis/map-components/components/arcgis-expand";
import "@arcgis/map-components/components/arcgis-layer-list";
import "@arcgis/map-components/components/arcgis-legend";
import "@arcgis/map-components/components/arcgis-scale-bar";

function SolarMap() {
  const arcgisMapRef = useRef(null);
  const [layer, setLayer] = useState(null);
  const [minValue, setMinValue] = useState(0);
  const [maxValue, setMaxValue] = useState(10);
  const [selectedValue, setSelectedValue] = useState(0);

  useEffect(() => {
    const mapElement = arcgisMapRef.current;

    const handleViewReady = async () => {
      const map = mapElement?.map;
      if (!map) return;

      await map.loadAll();

      const parentLayer = map.allLayers.find(
        (item) => item.title === "Calgary_Rooftop_Solar_Potential"
      );

      if (!parentLayer) return;

      await parentLayer.load();

      const solarLayer = parentLayer.layers?.find(
        (l) =>
          l.title ===
          "Neighborhood Solar Potencial Categaries"
      );

      if (!solarLayer) return;

      setLayer(solarLayer);

      await solarLayer.load();

      const result = await solarLayer.queryFeatures({
        where: "1=1",
        outStatistics: [
          {
            statisticType: "min",
            onStatisticField: "MEAN",
            outStatisticFieldName: "minimum"
          },
          {
            statisticType: "max",
            onStatisticField: "MEAN",
            outStatisticFieldName: "maximum"
          }
        ],
        returnGeometry: false
      });

      const statistics =
        result.features[0]?.attributes;

      if (statistics) {
        setMinValue(statistics.minimum);
        setMaxValue(statistics.maximum);
        setSelectedValue(statistics.minimum);
      }
    };

    mapElement?.addEventListener(
      "arcgisViewReadyChange",
      handleViewReady
    );

    return () => {
      mapElement?.removeEventListener(
        "arcgisViewReadyChange",
        handleViewReady
      );
    };
  }, []);

  const handleSolarFilter = (event) => {
    const value = Number(event.target.value);

    setSelectedValue(value);

    if (layer) {
      layer.definitionExpression =
        \`MEAN >= \${value}\`;
    }
  };

  return (
    <div className="relative h-full w-full">
      <arcgis-map
        ref={arcgisMapRef}
        item-id="3280b93d728e472ab8ac0aa2491dae0f"
        center="-114.0719, 51.0447"
        zoom="10"
      >
      </arcgis-map>
    </div>
  );
}

export default SolarMap;`}
        />
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-(--secondary) dark:text-(--secondary-dark)">
            Methodology
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 dark:text-white md:text-4xl">
            Solar Potential Analysis Workflow
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-600 dark:text-gray-400">
            The analysis evaluates residential rooftop solar potential across
            Calgary at the neighbourhood level. Spatial and attribute data were
            combined to calculate and visualize mean solar potential for each
            neighbourhood.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <span className="text-sm font-semibold text-(--secondary) dark:text-(--secondary-dark)">
              01
            </span>

            <h3 className="mt-4 font-semibold text-gray-900 dark:text-white">
              Data Preparation
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
              Prepared Calgary neighbourhood and rooftop solar potential
              datasets for spatial analysis.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <span className="text-sm font-semibold text-(--secondary) dark:text-(--secondary-dark)">
              02
            </span>

            <h3 className="mt-4 font-semibold text-gray-900 dark:text-white">
              Spatial Analysis
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
              Calculated neighbourhood-level solar potential using the MEAN
              field from the solar analysis layer.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <span className="text-sm font-semibold text-(--secondary) dark:text-(--secondary-dark)">
              03
            </span>

            <h3 className="mt-4 font-semibold text-gray-900 dark:text-white">
              Web GIS Development
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
              Developed an interactive Web GIS application using React and the
              ArcGIS Maps SDK for JavaScript.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <span className="text-sm font-semibold text-(--secondary) dark:text-(--secondary-dark)">
              04
            </span>

            <h3 className="mt-4 font-semibold text-gray-900 dark:text-white">
              Interactive Filtering
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
              Added a dynamic MEAN-value slider allowing users to explore
              neighbourhoods based on solar potential.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-(--secondary) dark:text-(--secondary-dark)">
            Results
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 dark:text-white md:text-4xl">
            Spatial Patterns in Solar Potential
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-600 dark:text-gray-400">
            The analysis reveals variation in residential rooftop solar
            potential across Calgary neighbourhoods. The interactive map allows
            users to explore these spatial differences and examine
            neighbourhood-level attribute information.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Spatial Variation
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
              Solar potential varies between neighbourhoods, allowing areas with
              different levels of rooftop solar potential to be spatially
              compared.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Interactive Exploration
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
              Users can search the map, inspect neighbourhood attributes, view
              the legend, and filter locations using the actual MEAN
              solar-potential values.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Web GIS Application
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400">
              The project demonstrates how spatial analysis results can be
              transformed into an interactive web application using modern
              JavaScript and ArcGIS technologies.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default SolarProject;
