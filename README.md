# Miss-Priti-ai

A lightweight Python web chatbot with a friendly Hinglish persona.

## Run locally

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

Open `http://localhost:5000` in your browser.

## Test

```bash
python -m unittest -v
```

## Android APK

This project includes a no-server mobile build, so the APK works directly on a phone.

From the repository:

```bash
npm ci
npm run build
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

The APK will be generated at `android/app/build/outputs/apk/debug/app-debug.apk`.

GitHub Actions can also build it: open **Actions**, run **Build Android APK**, then download
the `Miss-Priti-debug-apk` artifact.