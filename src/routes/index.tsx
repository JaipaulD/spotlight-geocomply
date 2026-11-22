import { createFileRoute } from "@tanstack/react-router";
import { SpotlightPage } from "./spotlight.index";

export const Route = createFileRoute("/")({
  component: SpotlightPage,
  head: () => ({
    meta: [
      { title: "G’intern Spotlight · GeoComply candidate review" },
      { name: "description", content: "Review candidate videos, documents, and evaluations in one focused GeoComply workspace." },
      { property: "og:title", content: "G’intern Spotlight · GeoComply candidate review" },
      { property: "og:description", content: "Review candidate videos, documents, and evaluations in one focused GeoComply workspace." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});
