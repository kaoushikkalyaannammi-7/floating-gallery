import { useState } from 'react'
import FloatingImage from './components/FloatingImage';
import './App.css'
import Scene from './components/Scene';
import ImageModal from './components/ImageModal';
import axios from 'axios';  
import {useEffect} from 'react';


function App() {
  const [image,setImage]=useState([]);
  const [selectedImage, setSelectedImage] = useState(null);

  const fetchImages=async()=>{
    try{
      const response=await await axios.get(
  "https://floating-gallery-backend.onrender.com/api/images"
);

      const formattedImages=response.data.images.map((img)=>({
        id: img._id,
        url: img.imageUrl,
        type: "image"
      }));

      setImage(formattedImages);
    } catch (error) {
      console.error(error);
    }
  }
useEffect(()=>{
  fetchImages();
},[]);

const handleUpload = async (e) => {
  const files = Array.from(e.target.files);

  const validFiles = files.filter(
    (file) => file.type.startsWith("image/")
  );

  try {
    const uploadedImages = await Promise.all(
      validFiles.map(async (file) => {
        const formData = new FormData();

        formData.append("image", file);

        const response = await axios.post(
  "https://floating-gallery-backend.onrender.com/api/images/upload",
  formData
);

        return {
          id: response.data.image._id,
          url: response.data.image.imageUrl,
          type: "image",
        };
      })
    );

    setImage((prev) => [
      ...prev,
      ...uploadedImages,
    ]);

  } catch (error) {
    console.error(error);
  }
};
const randomDiscovery = () => {
  if (image.length === 0) return;

  const randomImage =
    image[Math.floor(Math.random() * image.length)];

  setSelectedImage(randomImage);
};
 const handleImageClick = (img) => {
  setSelectedImage(img);
};

  return (
    <>
    <div className="app">
    <div className="upload-panel" style={{padding:"20px"}}>
      <input type="file" multiple accept="image/*,video/*" onChange={handleUpload} />
      <button
    className="discover-btn"
    onClick={randomDiscovery}
  >
    🎲 Discover
  </button>

      </div>
      <h1 className="title">Floating Gallery!</h1>
      
      <Scene images={image} onImageClick={handleImageClick} />
    </div>
   {selectedImage && (
  <ImageModal
    image={selectedImage.url}
    selectedImage={selectedImage}
    setImage={setImage}
    setSelectedImage={setSelectedImage}
    onClose={() => setSelectedImage(null)}
  />
)}
    </>

    
   
  )
}

export default App
