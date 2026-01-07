# AI Text Detector Browser Extension

A Chrome browser extension that detects patterns commonly found in AI-generated text and applies grey highlights to make the text harder to read.

## Features

- 🔍 **Pattern Detection**: Identifies AI-generated text using heuristics including:
  - Common AI buzzwords (delve, tapestry, landscape, navigate, etc.)
  - Overused transition phrases and hedging language
  - Sentence structure patterns typical of AI writing

- 🎨 **Visual Highlighting**: Applies grey overlay and reduces contrast on detected text
- 🔄 **Toggle On/Off**: Easy toggle via extension popup
- ⚡ **Dynamic Detection**: Works with dynamically loaded content
- 📊 **AI Score**: Hover over highlighted text to see the AI confidence score

## Installation

### Chrome/Edge/Brave

1. Open your browser and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top-right corner)
3. Click "Load unpacked"
4. Select the `llm-sleuth` directory
5. The extension icon should appear in your toolbar

### Creating Icons

Before loading the extension, you need to create icon files. You can:

**Option 1**: Use an online icon generator or image editor to create three PNG files:
- `icon16.png` (16x16 pixels)
- `icon48.png` (48x48 pixels)
- `icon128.png` (128x128 pixels)

**Option 2**: Use a simple placeholder script:
```bash
# macOS (requires ImageMagick)
convert -size 128x128 xc:gray -pointsize 72 -draw "text 30,80 'AI'" icon128.png
convert icon128.png -resize 48x48 icon48.png
convert icon128.png -resize 16x16 icon16.png

# Or use any square grey image with "AI" text on it
```

## Usage

1. Click the extension icon in your toolbar
2. Toggle "Enable Detection" on or off
3. Browse any website - AI-generated text will be highlighted with grey
4. Hover over highlighted sections to see the AI confidence score

## How It Works

The extension analyzes text blocks on web pages and calculates an "AI score" based on:

- **Buzzword frequency**: Words like "delve", "multifaceted", "leverage", "paradigm"
- **Common AI phrases**: "It is important to note", "in today's digital age", "moving forward"
- **Hedging language**: "may help to", "could potentially", "arguably"
- **Sentence patterns**: Excessive use of semicolons, em-dashes, and structured lists

Text blocks with scores above the threshold receive grey highlighting to make them harder to read.

## Customization

You can adjust the detection sensitivity by modifying the threshold in `content.js`:

```javascript
// Line ~148 in content.js
if (score > 2) {  // Lower = more sensitive, Higher = less sensitive
  block.classList.add('ai-text-highlight');
}
```

## Files

- `manifest.json` - Extension configuration
- `content.js` - AI detection logic and text highlighting
- `content.css` - Styling for grey highlights
- `popup.html` - Extension popup interface
- `popup.js` - Popup functionality
- `icon*.png` - Extension icons (need to be created)

## Privacy

This extension:
- ✅ Runs entirely locally in your browser
- ✅ Does not send any data to external servers
- ✅ Does not collect or store personal information
- ✅ Only analyzes visible text on web pages

## License

MIT License - Feel free to modify and distribute
