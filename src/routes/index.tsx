import { createFileRoute } from "@tanstack/react-router";
import { ParijayeeSite } from "@/components/ParijayeeSite";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Parijayee Pakhi | Belong, create, grow together" },
      {
        name: "description",
        content:
          "Parijayee Pakhi is a welcoming community for specially abled people to share creativity, confidence and connection.",
      },
      { property: "og:title", content: "Parijayee Pakhi | Belong, create, grow together" },
      {
        property: "og:description",
        content:
          "A place for inclusion, creative expression and community participation with Parijayee Pakhi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ParijayeeSite,
});
