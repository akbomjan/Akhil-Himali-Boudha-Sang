import type { Metadata } from "next";
import { GalleryManager } from "@/components/admin/gallery-manager";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Upload gallery images, manage categories and control display order.",
};

export default function AdminGalleryPage() {
  return <GalleryManager />;
}
