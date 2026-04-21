# ImageCaptioner - AI-Powered Image Understanding

A modern web application that uses artificial intelligence to analyze images and generate accurate captions. Built with React, Vite, Tailwind CSS, and Transformers.js.

## Features

✨ **Real-time Image Captioning** - Upload any image and get AI-generated captions instantly  
🔐 **Privacy First** - All processing happens in your browser; no data is sent to external servers  
⚡ **Lightning Fast** - Optimized model runs efficiently on modern devices  
🎨 **Beautiful UI** - Clean, intuitive, and responsive design  
📸 **Flexible Input** - Supports drag-and-drop or file browsing  

## How It Works

1. **Upload an Image** - Drag and drop an image or click to browse files
2. **Click Generate Caption** - The app loads the AI model and analyzes the image
3. **Get Results** - Receive a natural language description of the image content

## Technology Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **AI/ML**: Transformers.js with Xenova's vit-gpt2-image-captioning model
- **Runtime**: Uses WebGPU/WebGL for GPU acceleration

## Supported Image Formats

- JPG / JPEG
- PNG
- GIF
- WebP

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Model Information

The application uses the **Xenova/vit-gpt2-image-captioning** model:
- Lightweight and optimized for browser execution
- Based on Vision Transformer (ViT) for image encoding and GPT-2 for text generation
- First run downloads the model (~350MB), subsequent runs use cached version
- Generates captions up to 100 tokens long

## Browser Requirements

- Modern browser with WebGPU or WebGL support
- Minimum 2GB RAM (for model loading)
- Latest versions of Chrome, Edge, Firefox, or Safari recommended

## Performance Notes

- **First Run**: May take 1-2 minutes as the model is downloaded and cached
- **Subsequent Runs**: 10-30 seconds depending on image size and device capabilities
- **Best Performance**: Use GPU-enabled browser (WebGPU support in Chrome 113+)

## Privacy

All image analysis happens locally in your browser using client-side processing. Images are never sent to any external server. Your privacy is our priority.

## Future Enhancements

- Multiple model options (faster vs. more accurate)
- Batch processing for multiple images
- Custom caption prompts
- Export captions in various formats
- Camera input for real-time captioning

## License

MIT License - Feel free to use and modify as needed.

## Credits

Built with [Transformers.js](https://huggingface.co/docs/transformers.js) and [Hugging Face](https://huggingface.co)
