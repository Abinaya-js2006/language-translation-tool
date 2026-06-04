from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv
import requests

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# Using MyMemory translation API (free, no API key required)
MYMEMORY_API = "https://api.mymemory.translated.net/get"

# Language codes
SUPPORTED_LANGUAGES = {
    'en': 'English',
    'ta': 'Tamil',
    'es': 'Spanish',
    'fr': 'French',
    'de': 'German',
    'it': 'Italian',
    'pt': 'Portuguese',
    'ru': 'Russian',
    'ja': 'Japanese',
    'zh': 'Chinese (Simplified)',
    'ko': 'Korean',
    'ar': 'Arabic',
    'hi': 'Hindi',
    'tr': 'Turkish',
    'pl': 'Polish',
    'nl': 'Dutch',
    'gr': 'Greek',
    'sv': 'Swedish',
    'vi': 'Vietnamese',
    'th': 'Thai',
    'id': 'Indonesian'
}

@app.route('/')
def index():
    return render_template('index.html', languages=SUPPORTED_LANGUAGES)

@app.route('/api/translate', methods=['POST'])
def translate():
    try:
        data = request.json
        text = data.get('text', '').strip()
        source_lang = data.get('source_lang', 'en')
        target_lang = data.get('target_lang', 'es')
        
        if not text:
            return jsonify({'error': 'Text is required'}), 400
        
        if source_lang == target_lang:
            return jsonify({
                'translatedText': text,
                'sourceLanguage': source_lang,
                'targetLanguage': target_lang,
                'status': 'info',
                'message': 'Source and target languages are the same'
            })
        
        # Call MyMemory API
        params = {
            'q': text,
            'langpair': f'{source_lang}|{target_lang}'
        }
        
        response = requests.get(MYMEMORY_API, params=params, timeout=10)
        response.raise_for_status()
        
        result = response.json()
        
        if result.get('responseStatus') == 200:
            translated_text = result.get('responseData', {}).get('translatedText', '')
            return jsonify({
                'translatedText': translated_text,
                'sourceLanguage': source_lang,
                'targetLanguage': target_lang,
                'status': 'success'
            })
        else:
            return jsonify({
                'error': 'Translation failed',
                'status': 'error'
            }), 500
    
    except requests.exceptions.Timeout:
        return jsonify({'error': 'Request timeout. Please try again.'}), 500
    except requests.exceptions.RequestException as e:
        return jsonify({'error': f'API Error: {str(e)}'}), 500
    except Exception as e:
        return jsonify({'error': f'Server error: {str(e)}'}), 500

@app.route('/api/languages', methods=['GET'])
def get_languages():
    return jsonify(SUPPORTED_LANGUAGES)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
