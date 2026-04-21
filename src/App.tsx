import { useState } from 'react';
import ImageUploader from './components/ImageUploader';
import BatchProcessor from './components/BatchProcessor';
import CaptionDisplay from './components/CaptionDisplay';

interface ProcessedImage {
  id: string;
  imageData: string;
  caption: string;
  confidence: number;
  translations: { [key: string]: string };
}

export default function App() {
  const [processedImages, setProcessedImages] = useState<ProcessedImage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [batchMode, setBatchMode] = useState(false);
  const [selectedImageId, setSelectedImageId] = useState<string | null>(null);

  const handleBatchProcess = async () => {
    setBatchMode(true);
    setIsLoading(true);
    // Batch processing will be handled by BatchProcessor component
  };

  const handleSingleImageProcess = () => {
    setBatchMode(false);
    setIsLoading(true);
  };

  const addProcessedImage = (image: ProcessedImage) => {
    setProcessedImages([image, ...processedImages]);
    setSelectedImageId(image.id);
    setIsLoading(false);
  };

  const removeProcessedImage = (id: string) => {
    setProcessedImages(processedImages.filter(img => img.id !== id));
    if (selectedImageId === id) {
      setSelectedImageId(processedImages.length > 1 ? processedImages[0].id : null);
    }
  };

  const clearAll = () => {
    setProcessedImages([]);
    setSelectedImageId(null);
  };

  const selectedImage = processedImages.find(img => img.id === selectedImageId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-white/20 p-3 rounded-lg">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-bold">ImageScribe AI</h1>
              <p className="text-blue-100 text-sm">Smart Image Captioning with Translation & Voice</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Panel - Upload/Input */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Upload Images</h2>
              <ImageUploader
                onSingleImage={() => handleSingleImageProcess()}
                onBatchImages={() => handleBatchProcess()}
                isLoading={isLoading}
              />
              
              {/* Mode Toggle */}
              <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
                <p className="text-sm text-gray-600 mb-3">Current Mode:</p>
                <p className="text-lg font-semibold text-blue-600">
                  {batchMode ? '📦 Batch Processing' : '🖼️ Single Image'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Panel - Results */}
          <div className="lg:col-span-2">
            {processedImages.length === 0 ? (
              <div className="bg-white rounded-xl shadow-md p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">No Images Yet</h3>
                <p className="text-gray-600">Upload images to get started with AI-powered captions</p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Image Tabs */}
                <div className="bg-white rounded-xl shadow-md p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-800">
                      Processed Images ({processedImages.length})
                    </h3>
                    {processedImages.length > 0 && (
                      <button
                        onClick={clearAll}
                        className="text-sm px-3 py-1 text-red-600 hover:bg-red-50 rounded-lg transition"
                      >
                        Clear All
                      </button>
                    )}
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {processedImages.map((img) => (
                      <div
                        key={img.id}
                        className={`relative flex-shrink-0 cursor-pointer group transition-all ${
                          selectedImageId === img.id ? 'ring-2 ring-purple-600' : ''
                        }`}
                        onClick={() => setSelectedImageId(img.id)}
                      >
                        <img
                          src={img.imageData}
                          alt="Processed"
                          className="h-20 w-20 object-cover rounded-lg hover:opacity-80 transition"
                        />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeProcessedImage(img.id);
                          }}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Caption Display */}
                {selectedImage && (
                  <CaptionDisplay
                    image={selectedImage}
                    onRemove={() => removeProcessedImage(selectedImage.id)}
                  />
                )}
              </div>
            )}
          </div>
        </div>

        {/* Batch Processor Modal */}
        {batchMode && (
          <BatchProcessor
            onComplete={(images) => {
              images.forEach(img => addProcessedImage(img));
              setBatchMode(false);
            }}
            onCancel={() => {
              setBatchMode(false);
              setIsLoading(false);
            }}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-400 text-center py-4 mt-12">
        <p className="text-sm">
          ImageScribe AI • Powered by Transformers.js & Web APIs • Free & Open Source
        </p>
      </footer>
    </div>
  );
}
