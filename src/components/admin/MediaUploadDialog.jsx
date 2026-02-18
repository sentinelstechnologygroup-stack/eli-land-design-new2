import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Upload, Loader2 } from "lucide-react";

const PLACEMENT_OPTIONS = [
  { value: "home.hero", label: "Home → Hero" },
  { value: "home.services.design", label: "Home → Design Service" },
  { value: "home.services.commercial", label: "Home → Commercial Service" },
  { value: "home.services.construction", label: "Home → Construction Service" },
  { value: "home.featured", label: "Home → Featured Projects" },
  { value: "about.hero", label: "About → Hero" },
  { value: "about.principal", label: "About → Principal Photo" },
  { value: "design.hero", label: "Design → Hero" },
  { value: "design.commercial.hero", label: "Commercial Design → Hero" },
  { value: "design.commercial.featured", label: "Commercial Design → Featured Image" },
  { value: "design.residential.hero", label: "Residential Design → Hero" },
  { value: "construction.hero", label: "Construction → Hero" },
  { value: "projects.hero", label: "Projects → Hero" },
  { value: "projects.featured", label: "Projects → Featured Project" },
  { value: "galleries.commercial", label: "Galleries → Commercial" },
  { value: "galleries.residential", label: "Galleries → Residential" },
  { value: "galleries.construction", label: "Galleries → Construction" },
];

export default function MediaUploadDialog({ open, onClose, onSuccess }) {
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    type: "image",
    title: "",
    alt: "",
    caption: "",
    credit: "",
    placements: [],
    gallery: "",
    featured: false,
    status: "published",
  });
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileSelect = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);

    try {
      let fileUrl = "";
      if (selectedFile) {
        const uploadResult = await base44.integrations.Core.UploadFile({ file: selectedFile });
        fileUrl = uploadResult.file_url;
      }

      await base44.entities.Media.create({
        ...formData,
        src: fileUrl,
        order: Date.now(),
      });

      onSuccess();
      onClose();
      setFormData({
        type: "image",
        title: "",
        alt: "",
        caption: "",
        credit: "",
        placements: [],
        gallery: "",
        featured: false,
        status: "published",
      });
      setSelectedFile(null);
    } catch (error) {
      alert("Upload failed: " + error.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Upload Media</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>File *</Label>
            <Input type="file" accept="image/*,video/*" onChange={handleFileSelect} required />
          </div>

          <div>
            <Label>Type *</Label>
            <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="image">Image</SelectItem>
                <SelectItem value="video">Video</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Title</Label>
            <Input
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Optional title"
            />
          </div>

          <div>
            <Label>Alt Text * (Required for SEO)</Label>
            <Input
              value={formData.alt}
              onChange={(e) => setFormData({ ...formData, alt: e.target.value })}
              placeholder="Describe the image for accessibility"
              required
            />
          </div>

          <div>
            <Label>Caption</Label>
            <Textarea
              value={formData.caption}
              onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
              placeholder="Optional caption"
              rows={2}
            />
          </div>

          <div>
            <Label>Credit</Label>
            <Input
              value={formData.credit}
              onChange={(e) => setFormData({ ...formData, credit: e.target.value })}
              placeholder="Photographer credit"
            />
          </div>

          <div>
            <Label>Placement</Label>
            <Select
              value={formData.placements[0] || ""}
              onValueChange={(value) => setFormData({ ...formData, placements: [value] })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select placement" />
              </SelectTrigger>
              <SelectContent>
                {PLACEMENT_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Gallery</Label>
            <Select value={formData.gallery} onValueChange={(value) => setFormData({ ...formData, gallery: value })}>
              <SelectTrigger>
                <SelectValue placeholder="None" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={null}>None</SelectItem>
                <SelectItem value="commercial">Commercial</SelectItem>
                <SelectItem value="residential">Residential</SelectItem>
                <SelectItem value="construction">Construction</SelectItem>
                <SelectItem value="featured">Featured</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="featured"
              checked={formData.featured}
              onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
            />
            <Label htmlFor="featured">Featured</Label>
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose} disabled={uploading}>
              Cancel
            </Button>
            <Button type="submit" disabled={uploading}>
              {uploading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  Upload
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}