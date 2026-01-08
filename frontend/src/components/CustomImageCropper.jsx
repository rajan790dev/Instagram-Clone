import React, { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import { getCroppedImg } from "./CropImage";

const CustomImageCropper = ({ image, onBack, onNext }) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [aspect, setAspect] = useState(1); // 👈 1:1 default
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const onCropComplete = useCallback((_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const handleNext = async () => {
    const croppedImage = await getCroppedImg(image, croppedAreaPixels);
    onNext(croppedImage);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="flex flex-col">

        {/* HEADER */}
        <div className="w-[35%] min-w-150 bg-black rounded-t-2xl py-2 px-4 flex justify-between items-center">
          <button onClick={onBack} className="text-sm text-gray-300">
            Back
          </button>
          <p className="font-semibold">Crop</p>
          <button
            onClick={handleNext}
            className="text-enabledBlue font-semibold"
          >
            Next
          </button>
        </div>

        {/* BODY */}
        <div className="relative w-[35%] min-w-150 h-170 bg-[#212328] overflow-hidden">

          {/* CROPPER */}
          <Cropper
            image={image}
            crop={crop}
            zoom={zoom}
            aspect={aspect}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
          />

          {/* BOTTOM CONTROLS */}
          <div className="absolute bottom-0 w-full px-4 pb-4 space-y-3
                          bg-linear-to-t from-black/80 to-transparent">

            {/* ASPECT BUTTONS */}
            <div className="flex gap-2 justify-center">
              <button
                onClick={() => setAspect(1)}
                className={`px-3 py-1 rounded text-sm ${
                  aspect === 1 ? "bg-white text-black" : "bg-black/60 text-white"
                }`}
              >
                1:1
              </button>

              <button
                onClick={() => setAspect(4 / 5)}
                className={`px-3 py-1 rounded text-sm ${
                  aspect === 4 / 5 ? "bg-white text-black" : "bg-black/60 text-white"
                }`}
              >
                4:5
              </button>

              <button
                onClick={() => setAspect(9 / 16)}
                className={`px-3 py-1 rounded text-sm ${
                  aspect === 9 / 16 ? "bg-white text-black" : "bg-black/60 text-white"
                }`}
              >
                9:16
              </button>
            </div>

            {/* ZOOM */}
            <input
              type="range"
              min={1}
              max={3}
              step={0.1}
              value={zoom}
              onChange={(e) => setZoom(e.target.value)}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomImageCropper;
