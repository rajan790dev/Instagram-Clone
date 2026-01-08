import React, { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import { getCroppedImg } from "./CropImage";

const ImageCropper = ({ image, onComplete }) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const onCropComplete = useCallback((_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const handleSave = async () => {
    const croppedImage = await getCroppedImg(image, croppedAreaPixels);
    onComplete(croppedImage);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
      <div className="bg-black w-[90%] max-w-md h-125 relative rounded-md overflow-hidden">

        {/* Crop Area */}
        <Cropper
          image={image}
          crop={crop}
          zoom={zoom}
          aspect={1} // 1:1 DP | 4/5 feed | 9/16 story
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onCropComplete={onCropComplete}
        />

        {/* Controls */}
        <div className="absolute bottom-0 w-full bg-black p-4">
          <input
            type="range"
            min={1}
            max={3}
            step={0.1}
            value={zoom}
            onChange={(e) => setZoom(e.target.value)}
            className="w-full"
          />

          <button
            onClick={handleSave}
            className="mt-3 w-full bg-blue-500 py-2 rounded text-white font-semibold"
          >
            Crop & Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageCropper;
