import { author, url, host } from "@/constants/string";
import { Metadata } from "next";
import {
  Icon,
  IconURL,
  Icons,
} from "next/dist/lib/metadata/types/metadata-types";

export default function metadataBuilder(
  title: string,
  description: string,
  {
    og,
    path,
    keywords,
    icons,
  }: {
    og?: string;
    path?: string;
    keywords?: string[];
    icons?: IconURL | Icon[] | Icons | null | undefined;
  } = {}
): Metadata {
  return {
    title,
    description,
    creator: author,
    publisher: author,
    openGraph: {
      type: "website",
      locale: "en_US",
      url: url + path,
      title,
      description,
      siteName: title,
      images: og
        ? [
            {
              url: og,
              alt: host,
            },
          ]
        : undefined,
    },

    icons,
    keywords,
  };
}
