import sounddevice as sd

from .recognizer import Recognizer

SAMPLE_RATE = 16000
BLOCK_SIZE = 8192

def main() -> None:
    recognizer = Recognizer(sample_rate=SAMPLE_RATE)

    with sd.RawInputStream(
        samplerate=SAMPLE_RATE,
        blocksize=BLOCK_SIZE,
        dtype="int16",
        channels=1,
    ) as stream:
        print("Listening... Press Ctrl+C to stop.")

        while True:
            data, overflowed = stream.read(BLOCK_SIZE)
            if overflowed:
                print("Audio buffer overflow detected.")

            text = recognizer.process_audio_chunk(bytes(data))
            if text and text != "<UNK>":
                print(text)


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\nExiting...")
