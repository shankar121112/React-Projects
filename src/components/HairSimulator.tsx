'use client';

import { useState, useRef } from 'react';
import DynamicImage from './DynamicImage';

const HairSimulator = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleHairlineAdjustment = (type: 'lower' | 'higher' | 'natural') => {
    if (!selectedImage || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const img = document.createElement('img');
    img.src = selectedImage;
    img.onload = () => {
      // Reset canvas
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      // Apply hairline adjustment simulation
      // This is a simplified example - in a real application, you would use
      // more sophisticated image processing techniques
      switch (type) {
        case 'lower':
          // Simulate lower hairline
          ctx.fillStyle = '#000000';
          ctx.fillRect(0, img.height * 0.2, img.width, 20);
          break;
        case 'higher':
          // Simulate higher hairline
          ctx.clearRect(0, img.height * 0.2, img.width, 20);
          break;
        case 'natural':
          // Simulate natural hairline
          ctx.drawImage(img, 0, 0);
          break;
      }

      setPreviewUrl(canvas.toDataURL());
    };
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-6 text-center">Hair Transplant Simulator</h2>

      <div className="bg-white rounded-lg shadow-lg p-6">
        {/* Image Upload */}
        <div className="mb-6">
          <label className="block text-gray-700 mb-2">Upload Your Photo</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="w-full p-2 border rounded-md"
          />
        </div>

        {/* Preview Area */}
        <div className="mb-6">
          {selectedImage ? (
            <div className="relative aspect-video">
              <DynamicImage
                src={previewUrl || selectedImage}
                alt="Preview"
                className="object-contain rounded-lg"
              />
            </div>
          ) : (
            <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
              <p className="text-gray-500">Upload an image to preview</p>
            </div>
          )}
        </div>

        {/* Adjustment Controls */}
        {selectedImage && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Adjust Hairline</h3>
            <div className="grid grid-cols-3 gap-4">
              <button
                onClick={() => handleHairlineAdjustment('lower')}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Lower Hairline
              </button>
              <button
                onClick={() => handleHairlineAdjustment('natural')}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Natural Hairline
              </button>
              <button
                onClick={() => handleHairlineAdjustment('higher')}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Higher Hairline
              </button>
            </div>
          </div>
        )}

        {/* Hidden Canvas for Image Processing */}
        <canvas
          ref={canvasRef}
          style={{ display: 'none' }}
        />

        {/* Disclaimer */}
        <p className="mt-6 text-sm text-gray-600 text-center">
          Note: This is a simulation tool and results may vary. Please consult with our specialists for
          accurate treatment planning.
        </p>
      </div>
    </div>
  );
};

export default HairSimulator;