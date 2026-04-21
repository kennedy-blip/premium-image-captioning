import { useState } from 'react';
import { useTextToSpeech } from '../hooks/useTextToSpeech';
import { useTranslation } from '../hooks/useTranslation';

interface CaptionDisplayProps {
  image: {
    id: string;
    imageData: string;
    caption: string;
    confidence: number;
    translations: { [key: string]: string };
  };
  onRemove: () => void;
}

const LANGUAGES = [
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'it', name: 'Italian' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'ja', name: 'Japanese' },
  { code: 'zh', name: 'Chinese' },
  { code: 'ko', name: 'Korean' },
  { code: 'ru', name: 'Russian' },
  { code: 'ar', name: 'Arabic' },
  { code: 'hi', name: 'Hindi' },
  { code: 'nl', name: 'Dutch' },
];

export default function CaptionDisplay({ image, onRemove }: CaptionDisplayProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<string>('en');
  const [translatedCaption, setTranslatedCaption] = useState<string>(image.caption);
  const [translationLoading, setTranslationLoading] = useState(false);
  const { speak, isSpeaking } = useTextToSpeech();
  const { translate } = useTranslation();

  const handleTranslate = async (langCode: string) => {
    if (langCode === 'en') {
      setTranslatedCaption(image.caption);
      setSelectedLanguage('en');
      return;
    }

    setTranslationLoading(true);
    try {
      const result = await translate(image.caption, langCode);
      setTranslatedCaption(result);
      setSelectedLanguage(langCode);
    } catch (error) {
      console.error('Translation error:', error);
      alert('Failed to translate. Please try again.');
    } finally {
      setTranslationLoading(false);
    }
  };

  const handleSpeak = () => {
    speak(translatedCaption);
  };

  const confidencePercentage = Math.round(image.confidence * 100);
  const confidenceColor =
    confidencePercentage >= 80 ? 'text-green-600' :
    confidencePercentage >= 60 ? 'text-yellow-600' :
    'text-orange-600';

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      {/* Image Display */}
      <div className="relative aspect-video bg-gray-100 overflow-hidden">
        <img
          src={image.imageData}
          alt="Processed"
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4">
          <button
            onClick={onRemove}
            className="bg-red-500 hover:bg-red-600 text-white rounded-full p-2 shadow-lg transition"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Caption Section */}
      <div className="p-6 space-y-4">
        {/* Confidence Score */}
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">AI Confidence</span>
            <span className={`text-lg font-bold ${confidenceColor}`}>
              {confidencePercentage}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all ${
                confidencePercentage >= 80
                  ? 'bg-green-500'
                  : confidencePercentage >= 60
                  ? 'bg-yellow-500'
                  : 'bg-orange-500'
              }`}
              style={{ width: `${confidencePercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Original Caption */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">
            📝 English Caption
          </label>
          <p className="text-gray-800 leading-relaxed text-lg bg-blue-50 p-4 rounded-lg">
            {image.caption}
          </p>
        </div>

        {/* Translation Controls */}
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-gray-700">
            🌍 Translate To
          </label>
          <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
            <button
              onClick={() => handleTranslate('en')}
              disabled={translationLoading}
              className={`px-3 py-2 rounded-lg font-medium transition text-sm ${
                selectedLanguage === 'en'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              } ${translationLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              English
            </button>
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleTranslate(lang.code)}
                disabled={translationLoading}
                className={`px-3 py-2 rounded-lg font-medium transition text-sm ${
                  selectedLanguage === lang.code
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                } ${translationLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {lang.name}
              </button>
            ))}
          </div>
        </div>

        {/* Translated Caption */}
        {selectedLanguage !== 'en' && (
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              📤 Translated Caption
            </label>
            <div className="flex gap-2 items-start">
              <p className="text-gray-800 leading-relaxed text-lg bg-green-50 p-4 rounded-lg flex-1">
                {translationLoading ? (
                  <span className="text-gray-500 animate-pulse">Translating...</span>
                ) : (
                  translatedCaption
                )}
              </p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            onClick={handleSpeak}
            disabled={isSpeaking}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
          >
            <span className="text-xl">
              {isSpeaking ? '⏸️' : '🔊'}
            </span>
            {isSpeaking ? 'Playing...' : 'Speak Aloud'}
          </button>
          <button
            onClick={() => {
              const textToCopy = selectedLanguage === 'en' ? image.caption : translatedCaption;
              navigator.clipboard.writeText(textToCopy);
              alert('Caption copied to clipboard!');
            }}
            className="flex-1 flex items-center justify-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded-lg transition shadow-md hover:shadow-lg"
          >
            <span className="text-xl">📋</span>
            Copy Text
          </button>
        </div>

        {/* Metadata */}
        <div className="text-xs text-gray-400 pt-2 border-t">
          ID: {image.id.substring(0, 8)}...
        </div>
      </div>
    </div>
  );
}
