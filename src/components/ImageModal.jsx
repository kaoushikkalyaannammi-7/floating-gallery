import { useEffect } from "react";
import axios from "axios";
export default function ImageModal({ image, selectedImage,  setImage, setSelectedImage,onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () =>
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
  }, [onClose]);

  if (!image) return null;

  const downloadImage = () => {
    const link = document.createElement("a");
    link.href = image;
    link.download = "photo";
    link.click();
  };

  const openInNewTab = () => {
    window.open(image, "_blank");
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(image);
      alert("Link copied!");
    } catch {
      alert("Failed to copy");
    }
  };
  const handleDelete = async () => {
    console.log("Deleting:", selectedImage);
  await axios.delete(
  `https://floating-gallery-backend.onrender.com/api/images/${selectedImage.id}`
);
  setImage(prev =>
    prev.filter(img => img.id !== selectedImage.id)
  );

  setSelectedImage(null);
};

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
    >
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image}
          alt=""
          className="modal-image"
        />

        <div className="modal-actions">
          <button onClick={downloadImage}>
            ⬇ Download
          </button>

          <button onClick={copyLink}>
            🔗 Copy Link
          </button>

          <button onClick={openInNewTab}>
            🌐 Open
          </button>

          <button onClick={handleDelete}>
            🗑️ Delete
          </button>
          <button onClick={onClose}>
            ❌ Close
          </button>
        </div>
      </div>
    </div>
  );
}