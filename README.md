# 🇧🇷 Gerador CPF

A Brazilian CPF (Cadastro de Pessoas Físicas) number generator available as both a Chrome extension and Mac desktop app.

## Option 1: Chrome Extension (Recommended)

### Installation Instructions:

1. **Prepare the extension:**
   - Make sure you have all files: `manifest.json`, `popup.html`, `popup.js`
   - (Optional) Add icon files: `icon16.png`, `icon48.png`, `icon128.png` - or remove the icons section from manifest.json

2. **Install in Chrome/Edge/Brave:**
   - Open your browser and go to `chrome://extensions/` (or `edge://extensions/`)
   - Enable "Developer mode" (toggle in the top right)
   - Click "Load unpacked"
   - Select the folder containing your extension files
   - The extension will appear in your toolbar!

3. **Usage:**
   - Click the extension icon in your browser toolbar
   - Toggle between formatted (111.111.111-11) and raw (11111111111) formats
   - Click "Generate CPF" to create a new valid CPF
   - Click "Copy" to copy the CPF to your clipboard

### Features:
- ✅ Beautiful modern UI with gradient background
- ✅ Toggle between formatted and raw CPF display
- ✅ One-click copy to clipboard
- ✅ Instant generation of valid CPF numbers
- ✅ Works offline after installation

## Option 2: Mac Desktop App

### Installation Instructions:

1. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Run the app:**
   ```bash
   python mac_app.py
   ```

3. **Create a standalone app (optional):**
   ```bash
   # Install py2app
   pip install py2app

   # Create setup.py
   python setup.py py2app
   ```

### Features:
- ✅ Native macOS look and feel
- ✅ Toggle between formatted and raw display
- ✅ Copy to clipboard functionality
- ✅ Clean, intuitive interface

## About CPF Numbers

CPF (Cadastro de Pessoas Físicas) is the Brazilian individual taxpayer identification number. This tool generates valid CPF numbers using the official algorithm with proper check digits.

**⚠️ Important:** These are randomly generated numbers for testing purposes only. Do not use for fraudulent activities.

## Technical Details

- **Algorithm:** Implements the official CPF validation algorithm
- **Check Digits:** Properly calculates both verification digits
- **Format Options:** Supports both raw (11 digits) and formatted (XXX.XXX.XXX-XX) display

## Files Structure

```
gerador-cpf/
├── gerador_cpf.py          # Original Python script
├── manifest.json           # Chrome extension manifest
├── popup.html             # Extension popup interface
├── popup.js               # Extension JavaScript logic
├── mac_app.py             # Mac desktop application
├── requirements.txt       # Python dependencies
└── README.md              # This file
``` 