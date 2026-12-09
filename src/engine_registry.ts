export interface TtsBackend {
  id: string;
  capabilities: string[];
  minVramGb: number;
}

const backends: TtsBackend[] = [
  { id: "kokoro", capabilities: ["tts", "audiobook"], minVramGb: 2 },
  { id: "chatterbox", capabilities: ["voice-cloning", "dubbing"], minVramGb: 6 },
  { id: "qwen-tts", capabilities: ["voice-design", "multilingual"], minVramGb: 8 },
];

console.log(`voice-studio | local_backends=${backends.map((b) => b.id).join(",")} | cloud_required=false`);
