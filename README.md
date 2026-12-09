# voice-studio

Open-source, fully local **ElevenLabs** alternative (`debpalash/VoiceStudio`) running **voice cloning** (5–15s reference speech), **voice design**, **multilingual video dubbing**, chaptered **audiobooks**, and **transcription** directly on your own GPU/CPU with zero cloud keys.

<p align="center">
  
  
  <img width="679" height="452" alt="image" src="https://github.com/user-attachments/assets/c715f72b-a8b0-43c0-9294-f3b1d5cb055b" />

<img width="1280" height="888" alt="images1" src="https://github.com/user-attachments/assets/fdeca695-1008-4670-b293-e20644f3b7b5" />
<img width="1280" height="888" alt="images2" src="https://github.com/user-attachments/assets/40ff1d16-ee2c-4ab4-879a-f13ce1a5a583" />


## Local TTS Engine Registry (TypeScript)

- Supports isolated virtual environments for **Kokoro**, **Chatterbox**, **OmniVoice**, and **Qwen-TTS** backends (`src/engine_registry.ts`).
- Offline-first model cache and VRAM allocation rules (`configs/local_tts.json`).

<img width="1280" height="888" alt="images3" src="https://github.com/user-attachments/assets/992da9e4-b0aa-4bc4-a24a-86d05e57788e" />

```bash
node --experimental-strip-types src/engine_registry.ts
```

<p align="center">
<img width="1280" height="888" alt="images4" src="https://github.com/user-attachments/assets/75ef8b1d-fa6e-448c-8653-98fe5bd882c5" />

<img width="1280" height="888" alt="images5" src="https://github.com/user-attachments/assets/0e274be5-3189-485f-a551-b3b9b56515a8" />
