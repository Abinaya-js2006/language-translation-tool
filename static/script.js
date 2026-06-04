// DOM Elements
const inputText = document.getElementById('input-text');
const outputText = document.getElementById('output-text');
const sourceLangSelect = document.getElementById('source-lang');
const targetLangSelect = document.getElementById('target-lang');
const translateBtn = document.getElementById('translate-btn');
const swapBtn = document.getElementById('swap-btn');
const clearInputBtn = document.getElementById('clear-input-btn');
const copyBtn = document.getElementById('copy-btn');
const ttsInputBtn = document.getElementById('tts-input-btn');
const ttsOutputBtn = document.getElementById('tts-output-btn');
const downloadBtn = document.getElementById('download-btn');
const loader = document.getElementById('loader');
const messageDiv = document.getElementById('message');
const charCount = document.getElementById('char-count');
const translationStatus = document.getElementById('translation-status');

// State
let languages = {};
let isTranslating = false;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadLanguages();
    setupEventListeners();
});

// Load languages from server
async function loadLanguages() {
    try {
        const response = await fetch('/api/languages');
        const data = await response.json();
        languages = data;
        populateLanguageSelects();
    } catch (error) {
        console.error('Error loading languages:', error);
        showMessage('Error loading languages', 'error');
    }
}

// Populate language dropdown selects
function populateLanguageSelects() {
    const options = Object.entries(languages)
        .map(([code, name]) => `<option value="${code}">${name}</option>`)
        .join('');
    
    sourceLangSelect.innerHTML = options;
    targetLangSelect.innerHTML = options;
    
    // Set default values
    sourceLangSelect.value = 'en';
    targetLangSelect.value = 'es';
}

// Setup event listeners
function setupEventListeners() {
    translateBtn.addEventListener('click', handleTranslate);
    swapBtn.addEventListener('click', handleSwapLanguages);
    clearInputBtn.addEventListener('click', handleClearInput);
    copyBtn.addEventListener('click', handleCopyOutput);
    ttsInputBtn.addEventListener('click', () => handleTextToSpeech(inputText.value, sourceLangSelect.value));
    ttsOutputBtn.addEventListener('click', () => handleTextToSpeech(outputText.textContent, targetLangSelect.value));
    downloadBtn.addEventListener('click', handleDownload);
    inputText.addEventListener('input', updateCharCount);
    inputText.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            handleTranslate();
        }
    });
}

// Update character count
function updateCharCount() {
    charCount.textContent = inputText.value.length;
}

// Handle translation
async function handleTranslate() {
    const text = inputText.value.trim();
    const sourceLang = sourceLangSelect.value;
    const targetLang = targetLangSelect.value;

    if (!text) {
        showMessage('Please enter text to translate', 'error');
        return;
    }

    if (sourceLang === targetLang) {
        showMessage('Source and target languages must be different', 'error');
        return;
    }

    isTranslating = true;
    translateBtn.disabled = true;
    loader.classList.remove('hidden');
    messageDiv.classList.add('hidden');
    outputText.textContent = '';
    translationStatus.innerHTML = '';

    try {
        const response = await fetch('/api/translate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                text: text,
                source_lang: sourceLang,
                target_lang: targetLang
            })
        });

        const data = await response.json();

        if (response.ok) {
            outputText.textContent = data.translatedText;
            translationStatus.innerHTML = '<i class="fas fa-check-circle" style="color: #48bb78;"></i>';
            showMessage('Translation successful!', 'success');
        } else {
            showMessage(data.error || 'Translation failed', 'error');
        }
    } catch (error) {
        console.error('Translation error:', error);
        showMessage('Error during translation. Please try again.', 'error');
    } finally {
        isTranslating = false;
        translateBtn.disabled = false;
        loader.classList.add('hidden');
    }
}

// Swap languages
function handleSwapLanguages() {
    const temp = sourceLangSelect.value;
    sourceLangSelect.value = targetLangSelect.value;
    targetLangSelect.value = temp;

    // Also swap texts
    const tempText = inputText.value;
    inputText.value = outputText.textContent;
    outputText.textContent = tempText;
    
    updateCharCount();
}

// Clear input
function handleClearInput() {
    inputText.value = '';
    updateCharCount();
    inputText.focus();
}

// Copy output to clipboard
async function handleCopyOutput() {
    const text = outputText.textContent;
    
    if (!text) {
        showMessage('Nothing to copy', 'error');
        return;
    }

    try {
        await navigator.clipboard.writeText(text);
        showMessage('Copied to clipboard!', 'success');
        
        // Change button appearance temporarily
        const originalContent = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        setTimeout(() => {
            copyBtn.innerHTML = originalContent;
        }, 2000);
    } catch (error) {
        console.error('Copy error:', error);
        showMessage('Failed to copy text', 'error');
    }
}

// Text-to-Speech
function handleTextToSpeech(text, languageCode) {
    if (!text) {
        showMessage('No text to speak', 'error');
        return;
    }

    // Use Web Speech API
    if (!('speechSynthesis' in window)) {
        showMessage('Text-to-Speech is not supported in your browser', 'error');
        return;
    }

    // Cancel any ongoing speech
    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set language code (convert from translation language code to BCP 47)
    const languageMap = {
        'en': 'en-US',
        'ta': 'ta-IN',
        'es': 'es-ES',
        'fr': 'fr-FR',
        'de': 'de-DE',
        'it': 'it-IT',
        'pt': 'pt-PT',
        'ru': 'ru-RU',
        'ja': 'ja-JP',
        'zh': 'zh-CN',
        'ko': 'ko-KR',
        'ar': 'ar-SA',
        'hi': 'hi-IN',
        'tr': 'tr-TR',
        'pl': 'pl-PL',
        'nl': 'nl-NL',
        'gr': 'el-GR',
        'sv': 'sv-SE',
        'vi': 'vi-VN',
        'th': 'th-TH',
        'id': 'id-ID'
    };

    utterance.lang = languageMap[languageCode] || 'en-US';
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => {
        showMessage('Playing audio...', 'info');
    };

    utterance.onend = () => {
        showMessage('Audio playback finished', 'success');
    };

    utterance.onerror = (event) => {
        showMessage(`Speech error: ${event.error}`, 'error');
    };

    speechSynthesis.speak(utterance);
}

// Download translation as text file
function handleDownload() {
    const text = outputText.textContent;
    
    if (!text) {
        showMessage('Nothing to download', 'error');
        return;
    }

    const sourceText = inputText.value;
    const sourceLang = languages[sourceLangSelect.value];
    const targetLang = languages[targetLangSelect.value];

    const content = `TRANSLATION REPORT
==================

Source Language: ${sourceLang}
Target Language: ${targetLang}

SOURCE TEXT:
${sourceText}

TRANSLATED TEXT:
${text}

Generated at: ${new Date().toLocaleString()}
`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `translation_${targetLangSelect.value}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showMessage('Download started!', 'success');
}

// Show message
function showMessage(text, type = 'info') {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    messageDiv.classList.remove('hidden');

    // Auto hide after 5 seconds for success messages
    if (type === 'success') {
        setTimeout(() => {
            messageDiv.classList.add('hidden');
        }, 5000);
    }
}
