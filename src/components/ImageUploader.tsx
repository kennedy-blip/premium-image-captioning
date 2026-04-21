import React, { useRef } from 'react';

interface ImageUploaderProps {
  onSingleImage?: (imageData: string) => void;
  onBatchImages?: (imageDataArray: string[]) => void;
  isLoading?: boolean;
}

export default function ImageUploader({ 
  onSingleImage, 
  onBatchImages,
  isLoading = false 
}: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const batchFileInputRef = useRef<HTMLInputElement>(null);
  const [isDragActive, setIsDragActive] = React.useState(false);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageData = e.target?.result as string;
        if (onSingleImage) {
          onSingleImage(imageData);
        }
      };
      reader.readAsDataURL(file);
    } else {
      alert('Please select a valid image file');
    }
  };

  const handleMultipleFiles = async (files: FileList | File[]) => {
    if (!onBatchImages) return;

    const imageDataArray: string[] = [];
    let loaded = 0;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const imageData = e.target?.result as string;
          imageDataArray.push(imageData);
          loaded++;

          if (loaded === files.length) {
            if (imageDataArray.length > 0) {
              onBatchImages(imageDataArray);
            }
          }
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files[0]) {
      handleFile(files[0]);
    }
  };

  const handleBatchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      handleMultipleFiles(files);
    }
  };

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 1 && onBatchImages) {
      handleMultipleFiles(files);
    } else if (files && files[0]) {
      handleFile(files[0]);
    }
  };

  return (
    <div className="space-y-4">
      {/* Single Upload */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-2">Single Image</h3>
        <div
          className={`relative border-2 border-dashed rounded-lg p-6 transition-all ${
            isDragActive
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-300 bg-gray-50 hover:border-blue-400'
          } ${isLoading ? 'opacity-50 pointer-events-none' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleChange}
            className="hidden"
            disabled={isLoading}
          />

          <div className="text-center">
            <div className="text-3xl mb-2">📸</div>
            <p className="text-gray-600 font-medium text-sm mb-2">
              Drop image here
            </p>
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isLoading}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Choose Image
            </button>
          </div>
        </div>
      </div>

      {/* Batch Upload */}
      {onBatchImages && (
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Batch Upload</h3>
          <div
            className={`relative border-2 border-dashed border-purple-300 rounded-lg p-6 transition-all bg-purple-50 hover:border-purple-400 ${
              isLoading ? 'opacity-50 pointer-events-none' : ''
            }`}
          >
            <input
              ref={batchFileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleBatchChange}
              className="hidden"
              disabled={isLoading}
            />

            <div className="text-center">
              <div className="text-3xl mb-2">📦</div>
              <p className="text-gray-600 font-medium text-sm mb-2">
                Multiple images
              </p>
              <button
                onClick={() => batchFileInputRef.current?.click()}
                disabled={isLoading}
                className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Choose Images
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
