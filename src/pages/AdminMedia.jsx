import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Image, Trash2, Edit, AlertTriangle, Star } from "lucide-react";
import MediaUploadDialog from "../components/admin/MediaUploadDialog";
import MediaEditDialog from "../components/admin/MediaEditDialog";

export default function AdminMedia() {
  const [user, setUser] = useState(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [editMedia, setEditMedia] = useState(null);
  const [filter, setFilter] = useState({ gallery: "", placement: "" });
  const queryClient = useQueryClient();

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => setUser(null));
  }, []);

  const { data: mediaItems = [], isLoading } = useQuery({
    queryKey: ["media"],
    queryFn: () => base44.entities.Media.list("-order"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Media.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["media"] }),
  });

  const handleDelete = async (id) => {
    if (confirm("Delete this media item? This cannot be undone.")) {
      deleteMutation.mutate(id);
    }
  };

  const handleSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ["media"] });
  };

  const filteredMedia = mediaItems.filter((item) => {
    if (filter.gallery && item.gallery !== filter.gallery) return false;
    if (filter.placement && !item.placements?.includes(filter.placement)) return false;
    return true;
  });

  const missingAltItems = mediaItems.filter((item) => item.type === "image" && !item.alt);

  if (user?.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F0EA]">
        <div className="text-center">
          <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-serif-display text-[#1F2E23] mb-2">Access Denied</h1>
          <p className="text-[#1F2E23]/60 font-sans-clean">Admin access required</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F0EA]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-16">
        <div className="mb-12">
          <h1 className="font-serif-display text-[#1F2E23] text-4xl md:text-5xl font-light mb-4">
            Media Library
          </h1>
          <p className="text-[#1F2E23]/60 font-sans-clean text-base">
            Manage all images and videos used across the site
          </p>
        </div>

        {missingAltItems.length > 0 && (
          <div className="bg-yellow-50 border border-yellow-200 p-4 mb-8">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-yellow-900 mb-1">SEO Warning</div>
                <div className="text-yellow-800 text-sm">
                  {missingAltItems.length} image(s) missing alt text. Alt text is required for accessibility and SEO.
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between items-center mb-8">
          <div className="flex gap-4">
            <Input
              placeholder="Filter by placement..."
              className="w-64"
              value={filter.placement}
              onChange={(e) => setFilter({ ...filter, placement: e.target.value })}
            />
            <select
              className="px-4 py-2 border border-[#1F2E23]/10 bg-white"
              value={filter.gallery}
              onChange={(e) => setFilter({ ...filter, gallery: e.target.value })}
            >
              <option value="">All Galleries</option>
              <option value="commercial">Commercial</option>
              <option value="residential">Residential</option>
              <option value="construction">Construction</option>
              <option value="featured">Featured</option>
            </select>
          </div>
          <Button onClick={() => setUploadOpen(true)} className="bg-[#1F2E23] text-[#F5F0EA]">
            <Upload className="w-4 h-4 mr-2" />
            Upload Media
          </Button>
        </div>

        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All Media ({mediaItems.length})</TabsTrigger>
            <TabsTrigger value="images">Images</TabsTrigger>
            <TabsTrigger value="videos">Videos</TabsTrigger>
            <TabsTrigger value="featured">Featured</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-8">
            <MediaGrid
              items={filteredMedia}
              onEdit={setEditMedia}
              onDelete={handleDelete}
            />
          </TabsContent>

          <TabsContent value="images" className="mt-8">
            <MediaGrid
              items={filteredMedia.filter((item) => item.type === "image")}
              onEdit={setEditMedia}
              onDelete={handleDelete}
            />
          </TabsContent>

          <TabsContent value="videos" className="mt-8">
            <MediaGrid
              items={filteredMedia.filter((item) => item.type === "video")}
              onEdit={setEditMedia}
              onDelete={handleDelete}
            />
          </TabsContent>

          <TabsContent value="featured" className="mt-8">
            <MediaGrid
              items={filteredMedia.filter((item) => item.featured)}
              onEdit={setEditMedia}
              onDelete={handleDelete}
            />
          </TabsContent>
        </Tabs>
      </div>

      <MediaUploadDialog open={uploadOpen} onClose={() => setUploadOpen(false)} onSuccess={handleSuccess} />
      {editMedia && (
        <MediaEditDialog
          media={editMedia}
          open={!!editMedia}
          onClose={() => setEditMedia(null)}
          onSuccess={handleSuccess}
        />
      )}
    </div>
  );
}

function MediaGrid({ items, onEdit, onDelete }) {
  if (items.length === 0) {
    return (
      <div className="text-center py-16 text-[#1F2E23]/40">
        <Image className="w-16 h-16 mx-auto mb-4 opacity-20" />
        <p>No media items found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {items.map((item) => (
        <div key={item.id} className="bg-white border border-[#1F2E23]/10 overflow-hidden group">
          <div className="relative aspect-video">
            <img src={item.src} alt={item.alt || "Media"} className="w-full h-full object-cover" />
            {item.featured && (
              <div className="absolute top-2 right-2 bg-yellow-400 p-1.5">
                <Star className="w-4 h-4 text-white" />
              </div>
            )}
            {!item.alt && item.type === "image" && (
              <div className="absolute top-2 left-2 bg-red-500 p-1.5">
                <AlertTriangle className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
          <div className="p-4">
            <div className="text-sm font-semibold text-[#1F2E23] mb-1 truncate">{item.title || "Untitled"}</div>
            <div className="text-xs text-[#1F2E23]/40 mb-2">{item.type}</div>
            {item.gallery && (
              <div className="text-xs text-[#6B7F5E] mb-2 capitalize">Gallery: {item.gallery}</div>
            )}
            {item.placements && item.placements.length > 0 && (
              <div className="text-xs text-[#1F2E23]/40 mb-3 truncate">
                {item.placements[0]}
              </div>
            )}
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => onEdit(item)} className="flex-1">
                <Edit className="w-3 h-3 mr-1" />
                Edit
              </Button>
              <Button size="sm" variant="outline" onClick={() => onDelete(item.id)}>
                <Trash2 className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}