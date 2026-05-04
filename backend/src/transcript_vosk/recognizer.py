import json
import vosk

class Recognizer:
    def __init__(self, sample_rate: int = 16000, model_path: vosk.Path = vosk.Path("vosk-model-pt")):
        self.sample_rate = sample_rate
        self.model = vosk.Model(str(model_path))
        self.rec = vosk.KaldiRecognizer(self.model, sample_rate)

    def process_audio_chunk(self, data: bytes) -> str | None:
        if self.rec.AcceptWaveform(data):
            result = json.loads(self.rec.FinalResult())
            return result.get("text") or None
