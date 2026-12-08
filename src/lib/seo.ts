import type { Metadata } from "next";
export const meta = (title: string, description: string, path: string, absolute = false): Metadata => ({
  title: absolute ? { absolute: title } : title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path },
});
