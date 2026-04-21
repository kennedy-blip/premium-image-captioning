# 🔌 API Integration Guide - ImageScribe AI

Complete documentation for all APIs and integrations used in ImageScribe AI.

## Overview

ImageScribe AI integrates three main AI/API services:

1. **Transformers.js** - Image captioning (runs in browser)
2. **Google Translate API** - Multi-language translation
3. **Web Speech API** - Text-to-speech (native browser)

All APIs are **free** and **no authentication required** (except optional for production scale).

---

## 1. 🤖 Transformers.js - Image Captioning

### What It Does
Generates natural language descriptions of images using a Vision Transformer + GPT-2 model combination.

### Setup

```typescript
import { pipeline } from '@xenova/transformers';

// Initialize the captioning pipeline
const captioner = await pipeline(
  'image-to-text',
  'Xenova/vit-gpt2-image-captioning'
);
```

### Full Example

```typescript
async function captionImage(imageSource: string) {
  const captioner = await pipeline(
    'image-to-text',
    'Xenova/vit-gpt2-image-captioning'
  );

  const result = await captioner(imageSource, {
    max_new_tokens: 50  // Max length of caption
  });

  return result[0]; // Returns: { generated_text: "a dog on a beach" }
}

// Usage
const imageUrl = 'data:image/png;base64,...';
const caption = await captionImage(imageUrl);
console.log(caption); // Output: a dog on a beach
```

### Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| imageSource | string\|Tensor | Required | Base64 data URL or Image element |
| max_new_tokens | number | 20 | Maximum length of generated caption |
| num_beams | number | 1 | Beam search width (higher = better but slower) |

### Response Format

```typescript
interface CaptioningResponse {
  generated_text: string;
}

// Array response (one per image)
[
  { generated_text: "a white dog running on grass" }
]
```

### Performance Tips

```typescript
// For faster processing (less accurate)
const fast = await captioner(image, { max_new_tokens: 25 });

// For better quality (slower)
const quality = await captioner(image, { max_new_tokens: 100 });

// For batch processing
const batch = await Promise.all(
  images.map(img => captioner(img))
);
```

### Model Information

**Name**: `Xenova/vit-gpt2-image-captioning`

- **Base Models**:
  - Vision Transformer (ViT): Image encoding
  - GPT-2: Text generation
- **Training Data**: COCO Captions dataset
- **Input Size**: 384x384 pixels (auto-resized)
- **Output**: English text caption
- **Model Size**: ~100MB
- **Inference Time**: 2-5 seconds per image

### Alternative Models

```typescript
// Smaller model (faster)
'Xenova/vit-gpt2-image-captioning-small'

// Larger model (better quality)
'Xenova/vit-large-gpt2-image-captioning'

// Vision-only (needs external LLM for text)
'Xenova/clip-vit-large-patch14'
```

### Common Issues

**Issue**: Model takes too long to download
- **Solution**: Download happens once, results are cached
- **Workaround**: Pre-download in background

**Issue**: Out of memory on batch
- **Solution**: Process images sequentially
- **Code**: Use loop instead of `Promise.all()`

**Issue**: Poor quality captions
- **Solution**: Use larger model or refine prompt engineering

### Advanced Usage

```typescript
// Custom progress tracking
const captioner = await pipeline(
  'image-to-text',
  'Xenova/vit-gpt2-image-captioning',
  {
    progress_callback: (data: any) => {
      console.log(`Progress: ${data.status} ${data.progress?.toFixed(2)}%`);
    }
  }
);

// Batch with custom settings
const captions = await Promise.all(
  images.map(img => 
    captioner(img, {
      max_new_tokens: 50,
      repetition_penalty: 1.2  // Reduce repetition
    })
  )
);
```

---

## 2. 🌍 Google Translate API

### What It Does
Translates text to any of 100+ languages. Uses Google's free translation endpoint.

### Setup

```typescript
const translate = async (text: string, targetLang: string) => {
  const response = await fetch(
    `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=auto&tl=${targetLang}&q=${encodeURIComponent(text)}`
  );
  const data = await response.json();
  return data.sentences[0].trans;
};
```

### Full Example

```typescript
async function translateCaption(caption: string, targetLanguage: string) {
  try {
    const response = await fetch(
      `https://clients5.google.com/translate_a/t?` + 
      `client=dict-chrome-ex&` +
      `sl=auto&` +  // Auto-detect source language
      `tl=${targetLanguage}&` +
      `q=${encodeURIComponent(caption)}`
    );

    if (!response.ok) throw new Error('Translation failed');

    const data = await response.json();
    
    if (data.sentences?.[0]?.trans) {
      return data.sentences[0].trans;
    }
    
    throw new Error('Invalid response');
  } catch (error) {
    console.error('Translation error:', error);
    return caption; // Return original on error
  }
}

// Usage
const english = "a dog playing in the park";
const spanish = await translateCaption(english, 'es');
console.log(spanish); // "un perro jugando en el parque"
```

### URL Parameters

| Parameter | Value | Description |
|-----------|-------|-------------|
| client | `dict-chrome-ex` | **Required** - identifies as Chrome extension |
| sl | `auto` or language code | Source language (auto = detect) |
| tl | language code | Target language |
| q | text | Text to translate (URL encoded) |

### Language Codes

```typescript
const LANGUAGES = {
  'en': 'English',
  'es': 'Spanish',
  'fr': 'French',
  'de': 'German',
  'it': 'Italian',
  'pt': 'Portuguese',
  'ja': 'Japanese',
  'zh': 'Chinese (Simplified)',
  'zh-TW': 'Chinese (Traditional)',
  'ko': 'Korean',
  'ru': 'Russian',
  'ar': 'Arabic',
  'hi': 'Hindi',
  'nl': 'Dutch',
  // ... 100+ languages supported
};
```

### Response Format

```typescript
interface TranslationResponse {
  sentences: [
    {
      trans: string;       // Translated text
      orig: string;        // Original text
      backend: number;     // Backend version
    }
  ];
  dict?: any[];            // Optional dictionary entries
}
```

### Performance Tips

```typescript
// Cache translations
const translationCache = new Map<string, string>();

async function getCachedTranslation(text: string, lang: string) {
  const key = `${text}|${lang}`;
  
  if (translationCache.has(key)) {
    return translationCache.get(key);
  }
  
  const result = await translateCaption(text, lang);
  translationCache.set(key, result);
  return result;
}

// Batch translations with delay
async function batchTranslate(texts: string[], lang: string) {
  const results: string[] = [];
  
  for (const text of texts) {
    results.push(await translateCaption(text, lang));
    await new Promise(resolve => setTimeout(resolve, 100)); // Rate limiting
  }
  
  return results;
}
```

### Rate Limiting

- **Free Tier**: ~200 requests/day per IP
- **Soft Limit**: 500-2000 requests/day
- **Hard Limit**: Contact Google for higher limits

**Best Practice**: Implement caching and batch operations

### Common Issues

**Issue**: 403 Forbidden
- **Solution**: Ensure `client=dict-chrome-ex` parameter
- **Alternative**: Use `client=gtx` (less reliable)

**Issue**: CORS Error
- **Solution**: Translations work fine in browsers due to Google's CORS settings
- **Note**: May fail in Node.js (use proxy or server-side endpoint)

**Issue**: Rate limiting
- **Solution**: Add delay between requests
- **Code**: `await new Promise(r => setTimeout(r, 100))`

### Alternative Translation Services

```typescript
// LibreTranslate (free, open source)
async function libreTranslate(text: string, lang: string) {
  const response = await fetch('https://libretranslate.de/translate', {
    method: 'POST',
    body: JSON.stringify({
      q: text,
      source: 'auto',
      target: lang
    })
  });
  const data = await response.json();
  return data.translatedText;
}

// Puter (AI-powered, user-pays model)
async function puterTranslate(text: string, lang: string) {
  const response = await puter.ai.chat(
    `Translate to ${lang}: ${text}`
  );
  return response;
}
```

---

## 3. 🔊 Web Speech API - Text-to-Speech

### What It Does
Converts text to speech using browser-native speech synthesis. No server needed.

### Setup

```typescript
function speak(text: string) {
  const utterance = new SpeechSynthesisUtterance(text);
  speechSynthesis.speak(utterance);
}
```

### Full Example

```typescript
function textToSpeech(text: string, options = {}) {
  // Check browser support
  if (!('speechSynthesis' in window)) {
    console.error('Speech Synthesis not supported');
    return false;
  }

  // Create utterance
  const utterance = new SpeechSynthesisUtterance(text);
  
  // Configure speech properties
  utterance.rate = options.rate || 1;        // 0.1 to 10
  utterance.pitch = options.pitch || 1;      // 0 to 2
  utterance.volume = options.volume || 1;    // 0 to 1
  utterance.lang = options.lang || 'en-US'; // BCP 47 language code
  
  // Handle events
  utterance.onstart = () => console.log('Speaking started');
  utterance.onend = () => console.log('Speaking ended');
  utterance.onerror = (e) => console.error('Error:', e.error);
  
  // Speak
  speechSynthesis.speak(utterance);
  return true;
}

// Usage
textToSpeech('Hello world', {
  rate: 1.2,
  pitch: 1,
  lang: 'en-US'
});
```

### Configuration Options

```typescript
interface SpeechOptions {
  // 0.1 (slow) to 10 (fast), default 1
  rate?: number;
  
  // 0 (low) to 2 (high), default 1
  pitch?: number;
  
  // 0 (silent) to 1 (loud), default 1
  volume?: number;
  
  // BCP 47 language code
  lang?: string;
  
  // Specific voice for synthesis
  voice?: SpeechSynthesisVoice;
}
```

### Language Codes

```typescript
// Common language codes
const SPEECH_LANGUAGES = {
  'en-US': 'English (US)',
  'en-GB': 'English (UK)',
  'es-ES': 'Spanish (Spain)',
  'es-MX': 'Spanish (Mexico)',
  'fr-FR': 'French',
  'de-DE': 'German',
  'it-IT': 'Italian',
  'pt-BR': 'Portuguese (Brazil)',
  'ja-JP': 'Japanese',
  'zh-CN': 'Chinese (Simplified)',
  'ko-KR': 'Korean',
  'ru-RU': 'Russian',
  'ar-SA': 'Arabic',
  'hi-IN': 'Hindi',
};
```

### Getting Available Voices

```typescript
function getAvailableVoices() {
  return speechSynthesis.getVoices();
}

function selectVoice(language: string) {
  const voices = getAvailableVoices();
  return voices.find(v => v.lang.startsWith(language));
}

// Usage
const voices = getAvailableVoices();
console.log(voices.map(v => `${v.name} (${v.lang})`));

// Select specific voice
const frenchVoice = selectVoice('fr');
const utterance = new SpeechSynthesisUtterance('Bonjour');
utterance.voice = frenchVoice;
speechSynthesis.speak(utterance);
```

### Control Functions

```typescript
// Pause
speechSynthesis.pause();

// Resume
speechSynthesis.resume();

// Cancel
speechSynthesis.cancel();

// Check if currently speaking
const isSpeaking = speechSynthesis.speaking;

// Get queue
const queue = speechSynthesis.getVoices().length;
```

### Advanced Usage

```typescript
// Speaking with events
const utterance = new SpeechSynthesisUtterance('Hello world');

utterance.onstart = () => console.log('Started');
utterance.onend = () => console.log('Ended');
utterance.onerror = (e) => console.error('Error:', e.error);
utterance.onpause = () => console.log('Paused');
utterance.onresume = () => console.log('Resumed');
utterance.onboundary = (e) => console.log('Boundary:', e.name);

speechSynthesis.speak(utterance);

// Custom error handling
utterance.onerror = (event) => {
  switch(event.error) {
    case 'network':
      console.error('Network error');
      break;
    case 'synthesis-unavailable':
      console.error('Synthesis unavailable');
      break;
    case 'synthesis-failed':
      console.error('Synthesis failed');
      break;
    // ... handle other errors
  }
};
```

### Browser Compatibility

```typescript
interface BrowserSupport {
  Chrome: '14+';    // Full support
  Firefox: '49+';   // Full support
  Safari: '14.1+';  // Full support
  Edge: '14+';      // Full support
  Opera: '10.6+';   // Full support
}

// Feature detection
if (!('speechSynthesis' in window)) {
  console.warn('Speech Synthesis not supported');
  // Fallback: provide alternative
}

if (!speechSynthesis.getVoices().length) {
  console.warn('No voices available');
  // Wait for voiceschanged event
  speechSynthesis.onvoiceschanged = () => {
    // Voices now available
  };
}
```

### Performance Tips

```typescript
// Cache voices on load
let cachedVoices: SpeechSynthesisVoice[] = [];

function initializeVoices() {
  speechSynthesis.onvoiceschanged = () => {
    cachedVoices = speechSynthesis.getVoices();
  };
}

// Optimize text for TTS
function optimizeForSpeech(text: string): string {
  return text
    .replace(/\./g, '.')      // Pause at periods
    .replace(/"/g, '')         // Remove quotes
    .replace(/\(.*?\)/g, '');  // Remove parentheses
}

// Batch speech
async function speakMultiple(texts: string[]) {
  for (const text of texts) {
    await new Promise(resolve => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.onend = resolve;
      speechSynthesis.speak(utterance);
    });
  }
}
```

### Common Issues

**Issue**: No voices available
- **Solution**: Wait for `voiceschanged` event
- **Code**: Add listener on page load

**Issue**: Speech not playing
- **Solution**: Ensure user has interacted with page
- **Workaround**: Add click handler before speaking

**Issue**: Different voices on different devices
- **Solution**: Fallback to default if specific voice unavailable

**Issue**: Pronunciation issues
- **Solution**: Use SSML markup (limited browser support)

---

## 🔗 Integration Example - Complete Flow

```typescript
import { pipeline } from '@xenova/transformers';

async function processImage(imageFile: File) {
  // 1. Read image
  const imageData = await readAsDataURL(imageFile);
  
  // 2. Generate caption
  const captioner = await pipeline('image-to-text', 'Xenova/vit-gpt2-image-captioning');
  const captionResult = await captioner(imageData);
  const caption = captionResult[0].generated_text;
  
  // 3. Translate caption
  const translated = await fetch(
    `https://clients5.google.com/translate_a/t?` +
    `client=dict-chrome-ex&sl=auto&tl=es&q=${encodeURIComponent(caption)}`
  ).then(r => r.json());
  
  const spanishCaption = translated.sentences[0].trans;
  
  // 4. Speak caption
  const utterance = new SpeechSynthesisUtterance(spanishCaption);
  utterance.lang = 'es-ES';
  speechSynthesis.speak(utterance);
  
  return { caption, spanishCaption };
}

// Helper function
function readAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
```

---

## 📊 Comparison Table

| Feature | Transformers.js | Google Translate | Web Speech API |
|---------|-----------------|------------------|----------------|
| **Authentication** | None | None | None |
| **Cost** | Free | Free (200req/day) | Free |
| **Processing** | Browser | Cloud | Browser |
| **Speed** | 2-5s/image | <1s/text | Instant |
| **Privacy** | ✅ 100% local | ⚠️ Sends text | ✅ 100% local |
| **Setup** | Easy | Easy | Easy |
| **Model** | Vision+Language | Translation | TTS Engine |

---

## 🚀 Deployment Considerations

### For Production Scale

```typescript
// Pre-download model in background
async function preloadModel() {
  try {
    await pipeline('image-to-text', 'Xenova/vit-gpt2-image-captioning');
    console.log('Model pre-loaded successfully');
  } catch (error) {
    console.error('Pre-load failed:', error);
  }
}

// Call on app initialization
preloadModel().catch(console.error);
```

### Rate Limiting Strategy

```typescript
class RateLimiter {
  private queue: Array<() => Promise<any>> = [];
  private processing = false;
  private delay = 100; // ms between requests

  async add<T>(fn: () => Promise<T>): Promise<T> {
    return new Promise((resolve, reject) => {
      this.queue.push(async () => {
        try {
          resolve(await fn());
        } catch (error) {
          reject(error);
        }
      });
      this.process();
    });
  }

  private async process() {
    if (this.processing || this.queue.length === 0) return;
    
    this.processing = true;
    const fn = this.queue.shift();
    
    if (fn) {
      await fn();
      await new Promise(r => setTimeout(r, this.delay));
    }
    
    this.processing = false;
    this.process();
  }
}
```

---

## 📚 Additional Resources

- [Transformers.js Documentation](https://huggingface.co/docs/transformers.js/)
- [Web Speech API MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
- [Google Translate API](https://cloud.google.com/translate)
- [Language Tags (BCP 47)](https://en.wikipedia.org/wiki/IETF_language_tag)

---

**Last Updated**: 2024
**API Version**: Latest stable
**Browser Support**: Modern browsers (2020+)
