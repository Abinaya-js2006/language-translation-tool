# Language Translation Tool

A modern, user-friendly web application for translating text between 20+ languages with advanced features like text-to-speech, copy functionality, and download options.

## Features

✨ **Core Features:**
- Support for 20+ languages
- Instant translation using MyMemory API (free, no API key required)
- Real-time character counter
- Beautiful, responsive UI

🎯 **Advanced Features:**
- **Language Swap**: Quickly switch between source and target languages
- **Text-to-Speech**: Listen to translations in native pronunciation
- **Copy to Clipboard**: One-click copying of translated text
- **Download**: Save translations as text files
- **Keyboard Shortcuts**: Press Ctrl+Enter to translate quickly

📱 **Responsive Design:**
- Works seamlessly on desktop, tablet, and mobile devices
- Optimized for all screen sizes

## Supported Languages

- English, Spanish, French, German, Italian, Portuguese
- Russian, Japanese, Chinese (Simplified), Korean
- Arabic, Hindi, Turkish, Polish, Dutch
- Greek, Swedish, Vietnamese, Thai, Indonesian

## Installation & Setup

### Prerequisites
- Python 3.7+
- pip (Python package installer)

### Step 1: Clone or Download the Project
```bash
cd language-translation-tool
```

### Step 2: Create a Virtual Environment (Recommended)
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

### Step 3: Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 4: Configure Environment Variables (Optional)
```bash
# Copy the example file
cp .env.example .env

# Edit .env if you want to use Google Cloud Translation API
```

### Step 5: Run the Application
```bash
python app.py
```

The application will start on `http://localhost:5000`

## Usage

1. **Enter Text**: Type or paste text in the "Source Text" field
2. **Select Languages**: Choose source and target languages from dropdowns
3. **Translate**: Click the "Translate" button or press Ctrl+Enter
4. **View Result**: Translated text appears in the "Translated Text" field
5. **Use Features**:
   - **Copy**: Copy translation to clipboard
   - **Speak**: Listen to text-to-speech (browser must support Web Speech API)
   - **Download**: Save translation as text file
   - **Swap**: Switch source and target languages

## API Configuration

### Using MyMemory API (Default - Free)
The application uses MyMemory API by default, which:
- Requires NO API key
- Has a rate limit of ~500 requests per hour per IP
- Works reliably for most use cases

### Using Google Cloud Translation API (Optional)

1. Set up a Google Cloud project and enable the Translation API
2. Create a service account and download the JSON key
3. Set the `GOOGLE_APPLICATION_CREDENTIALS` environment variable:
   ```bash
   export GOOGLE_APPLICATION_CREDENTIALS="/path/to/key.json"
   ```
4. Update `app.py` to use Google Translate instead of MyMemory

## Project Structure

```
language-translation-tool/
├── app.py                    # Flask backend application
├── requirements.txt          # Python dependencies
├── .env.example             # Environment variables template
├── README.md                # This file
├── templates/
│   └── index.html           # Main HTML template
└── static/
    ├── style.css            # Styling
    └── script.js            # Frontend functionality
```

## Browser Compatibility

- Chrome/Edge 60+
- Firefox 55+
- Safari 12+
- Opera 47+

### Text-to-Speech Support
- Supported in all modern browsers
- Works best in Chrome, Edge, and Safari

## Troubleshooting

### "Translation failed" Error
- Check your internet connection
- MyMemory API might be rate-limited; wait a few minutes
- Try with shorter text

### Text-to-Speech Not Working
- Ensure your browser has Text-to-Speech enabled
- Check browser permissions
- Not all languages may have voice support in all browsers

### Port Already in Use
If port 5000 is already in use:
```bash
python app.py --port 5001
```

## Performance Tips

- Maximum text length is 5000 characters
- For faster translations, use shorter paragraphs
- Text-to-Speech works best with shorter sentences (< 200 words)

## Security Notes

- Translations are sent to external API servers
- Do not translate sensitive or confidential information
- Ensure HTTPS is used in production

## Future Enhancements

- [ ] Support for more languages
- [ ] Translation history
- [ ] Batch file translation
- [ ] Custom API integration
- [ ] Dark mode
- [ ] Translation confidence scores
- [ ] Translator settings/preferences

## License

This project is open source and available under the MIT License.

## Support

For issues, feature requests, or improvements, please create an issue or submit a pull request.

---

**Built with ❤️ for language learners and developers worldwide**
