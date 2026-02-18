import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80";

export function useMediaConfig() {
  const { data: mediaItems = [], isLoading } = useQuery({
    queryKey: ["media-config"],
    queryFn: () => base44.entities.Media.filter({ status: "published" }),
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
  });

  const getMediaByPlacement = (placement) => {
    const items = mediaItems.filter(
      (item) => item.placements && item.placements.includes(placement)
    );
    return items.length > 0 ? items : [{ src: FALLBACK_IMAGE, alt: "Landscape architecture project" }];
  };

  const getMediaByGallery = (gallery) => {
    return mediaItems
      .filter((item) => item.gallery === gallery)
      .sort((a, b) => (b.order || 0) - (a.order || 0));
  };

  const getFeaturedMedia = () => {
    return mediaItems.filter((item) => item.featured);
  };

  const getHeroImages = (placement) => {
    const items = getMediaByPlacement(placement);
    return items.map((item) => ({
      src: item.src,
      alt: item.alt || "Hero image",
      caption: item.caption,
    }));
  };

  return {
    isLoading,
    mediaItems,
    getMediaByPlacement,
    getMediaByGallery,
    getFeaturedMedia,
    getHeroImages,
  };
}