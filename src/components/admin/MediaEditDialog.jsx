import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Save, Loader2 } from "lucide-react";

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

export default function MediaEditDialog({ media, open, onClose, onSuccess }) {
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    if (media) {
      setFormData({ ...media });
    }
  }, [media]);

  if (!formData) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await base44.entities.Media.update(media.id, formData);
      onSuccess();
      onClose();
    } catch (error) {
      alert("Save failed: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Media</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <img src={formData.src} alt={formData.alt} className="w-full h-48 object-cover mb-4" />
          </div>

          <div>
            <Label>Title</Label>
            <Input
              value={formData.title || ""}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Optional title"
            />
          </div>

          <div>
            <Label>Alt Text * (Required for SEO)</Label>
            <Input
              value={formData.alt || ""}
              onChange={(e) => setFormData({ ...formData, alt: e.target.value })}
              placeholder="Describe the image for accessibility"
              required
            />
          </div>

          <div>
            <Label>Caption</Label>
            <Textarea
              value={formData.caption || ""}
              onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
              placeholder="Optional caption"
              rows={2}
            />
          </div>

          <div>
            <Label>Credit</Label>
            <Input
              value={formData.credit || ""}
              onChange={(e) => setFormData({ ...formData, credit: e.target.value })}
              placeholder="Photographer credit"
            />
          </div>

          <div>
            <Label>Placement</Label>
            <Select
              value={formData.placements?.[0] || ""}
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
            <Select value={formData.gallery || ""} onValueChange={(value) => setFormData({ ...formData, gallery: value })}>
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
              id="featured-edit"
              checked={formData.featured || false}
              onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
            />
            <Label htmlFor="featured-edit">Featured</Label>
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose} disabled={saving}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}