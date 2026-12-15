import PlaceholderImage from "../ui/PlaceholderImage";

export default function ProductGallery({ gallery }) {
  return (
    <div className="grid grid-cols-1 gap-4">
      <PlaceholderImage src={gallery[0].src} alt={gallery[0].alt} ratio="aspect-square" />
      <div className="grid grid-cols-2 gap-4">
        {gallery.slice(1).map((photo) => (
          <PlaceholderImage key={photo.alt} alt={photo.alt} src={photo.src} ratio="aspect-square" />
        ))}
      </div>
    </div>
  );
}
