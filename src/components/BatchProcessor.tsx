import { useState, useEffect } from 'react';
import { useImageCaptioning } from '../hooks/useImageCaptioning';

interface ProcessedImage {
  id: string;
  imageData: string;
  caption: string;
  confidence: number;
  translations: { [key: string]: string };
}

interface BatchProcessorProps {
  onComplete: (images: ProcessedImage[]) => void;
  onCancel: () => void;
}

export default function BatchProcessor({ onComplete, onCancel }: BatchProcessorProps) {
  const [images, setImages] = useState<{ id: string; data: string }[]>([]);
  const [processedCount, setProcessedCount] = useState(0);
  const { generateCaption } = useImageCaptioning();

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
    addImages(files);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      addImages(Array.from(e.target.files));
    }
  };

  const addImages = async (files: File[]) => {
    const newImages: { id: string; data: string }[] = [];
    for (const file of files) {
      const reader = new FileReader();
      reader.onload = (event) => {
        newImages.push({
          id: `img_${Date.now()}_${Math.random()}`,
          data: event.target?.result as string,
        });
        if (newImages.length === files.length) {
          setImages([...images, ...newImages]);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    if (processedCount > 0 && processedCount === images.length) {
      processBatch();
    }
  }, [processedCount, images.length]);

  const processBatch = async () => {
    const processedImages: ProcessedImage[] = [];
    for (const image of images) {
      try {
        const caption = await generateCaption(image.data);
        processedImages.push({
          id: image.id,
          imageData: image.data,
          caption: caption.text || 'Unable to generate caption',
          confidence: caption.confidence || 0.5,
          translations: {},
        });
      } catch (error) {
        console.error('Error processing image:', error);
      }
    }
    onComplete(processedImages);
  };

  const handleProcessClick = () => {
    if (images.length > 0) {
      setProcessedCount(0);
      processBatch();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Batch Processing</h2>
            <p className="text-blue-100 text-sm">Upload multiple images at once</p>
          </div>
          <button
            onClick={onCancel}
            className="text-white hover:bg-white/20 p-2 rounded-lg transition"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Upload Area */}
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleFileDrop}
            className="border-2 border-dashed border-blue-300 rounded-lg p-8 text-center cursor-pointer hover:bg-blue-50 transition bg-blue-50/50"
          >
            <div className="text-4xl mb-2">📁</div>
            <p className="font-semibold text-gray-800 mb-2">Drag & drop images here</p>
            <p className="text-gray-600 text-sm mb-4">or</p>
            <label className="inline-block">
              <span className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg cursor-pointer transition">
                Select Images
              </span>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </label>
          </div>

          {/* Images Preview */}
          {images.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-gray-800">
                  Selected Images ({images.length})
                </h3>
                <button
                  onClick={() => setImages([])}
                  className="text-sm text-red-600 hover:text-red-700"
                >
                  Clear All
                </button>
              </div>
              <div className="grid grid-cols-4 gap-2 max-h-40 overflow-y-auto">
                {images.map((image) => (
                  <div key={image.id} className="relative group">
                    <img
                      src={image.data}
                      alt="Preview"
                      className="w-full h-20 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => setImages(images.filter(img => img.id !== image.id))}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition text-xs font-bold"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Processing Progress */}
          {processedCount > 0 && processedCount < images.length && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">Processing...</span>
                <span className="text-gray-600">{processedCount}/{images.length}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all"
                  style={{ width: `${(processedCount / images.length) * 100}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={onCancel}
              className="flex-1 px-4 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg transition"
            >
              Cancel
            </button>
            <button
              onClick={handleProcessClick}
              disabled={images.length === 0 || processedCount > 0}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {processedCount > 0 ? 'Processing...' : `Process ${images.length} Image${images.length !== 1 ? 's' : ''}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
