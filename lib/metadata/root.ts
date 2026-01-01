import { title, description, og } from "@/constants/string";
import { Metadata } from "next";
import metadataBuilder from "./builder";

const rootMetaData: Metadata = metadataBuilder(title, description, {
  keywords: [
    "Mobile",
    "Flutter",
    "Dart",
    "Web",
    "Next.js",
    "React",
    "TypeScript",
  ],
  og,
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-32x32.png",
    apple: "/apple-touch-icon.png",
  },
});

export default rootMetaData;
