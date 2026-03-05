import { useState, useRef } from "react";
import MaterialIcon from "@/components/MaterialIcon";
import { store, Photo } from "@/lib/store";

const tags = ["All", "Family", "Travel", "Daily life"];

const Gallery = () => {
  const [photos, setPhotos] = useState<Photo[]>(store.getPhotos());
  const [activeTag, setActiveTag] = useState("All");
  const [lightbox, setLightbox] = useState<Photo | null>(null);
  const [editCaption, setEditCaption] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const filtered = activeTag === "All" ? photos : photos.filter((p) => p.tag === activeTag);

  const handleUpload = (files: FileList | null) => {
    if (!files) return;
    const newPhotos: Photo[] = [];
    Array.from(files).forEach((file) => {
      const url = URL.createObjectURL(file);
      newPhotos.push({
        id: crypto.randomUUID(),
        url,
        caption: "",
        date: new Date().toISOString().split("T")[0],
        tag: "Daily life",
      });
    });
    const updated = [...newPhotos, ...photos];
    setPhotos(updated);
    store.setPhotos(updated);
  };

  const deletePhoto = (id: string) => {
    const updated = photos.filter((p) => p.id !== id);
    setPhotos(updated);
    store.setPhotos(updated);
    if (lightbox?.id === id) setLightbox(null);
  };

  const saveCaption = () => {
    if (!lightbox) return;
    const updated = photos.map((p) => (p.id === lightbox.id ? { ...p, caption: editCaption } : p));
    setPhotos(updated);
    store.setPhotos(updated);
    setLightbox({ ...lightbox, caption: editCaption });
  };

  const openLightbox = (photo: Photo) => {
    setLightbox(photo);
    setEditCaption(photo.caption);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-3xl font-serif font-semibold text-foreground">Gallery</h1>
        <button
          onClick={() => fileRef.current?.click()}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg shadow-warm hover:opacity-90 transition-opacity text-sm font-medium"
        >
          <MaterialIcon icon="add_photo_alternate" className="text-lg" />
          Upload Photos
        </button>
        <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => handleUpload(e.target.files)} />
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTag === tag
                ? "bg-primary text-primary-foreground shadow-warm"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <MaterialIcon icon="photo_library" className="text-6xl mb-4 block" />
          <p>No photos yet. Upload your first memory!</p>
        </div>
      ) : (
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {filtered.map((photo) => (
            <div
              key={photo.id}
              className="break-inside-avoid rounded-xl overflow-hidden bg-card shadow-warm group cursor-pointer relative"
              onClick={() => openLightbox(photo)}
            >
              <img src={photo.url} alt={photo.caption || "Photo"} className="w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-all duration-300" />
              <button
                onClick={(e) => { e.stopPropagation(); deletePhoto(photo.id); }}
                className="absolute top-2 right-2 p-1.5 bg-background/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <MaterialIcon icon="delete" className="text-lg text-destructive" />
              </button>
              {photo.caption && (
                <div className="p-3">
                  <p className="text-sm text-card-foreground">{photo.caption}</p>
                  <p className="text-xs text-muted-foreground">{photo.date}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-50 bg-foreground/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <div className="bg-background rounded-xl max-w-3xl w-full max-h-[90vh] overflow-auto shadow-warm-lg" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.url} alt={lightbox.caption || "Photo"} className="w-full rounded-t-xl object-contain max-h-[60vh]" />
            <div className="p-6 space-y-3">
              <input
                value={editCaption}
                onChange={(e) => setEditCaption(e.target.value)}
                placeholder="Add a caption..."
                className="w-full bg-secondary rounded-lg px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">{lightbox.date}</p>
                <div className="flex gap-2">
                  <button onClick={saveCaption} className="px-4 py-1.5 bg-primary text-primary-foreground rounded-lg text-sm hover:opacity-90 transition-opacity">
                    Save
                  </button>
                  <button onClick={() => setLightbox(null)} className="px-4 py-1.5 bg-secondary text-foreground rounded-lg text-sm hover:bg-muted transition-colors">
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
