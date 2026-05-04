APP_NAME = "translation-platform-backend"

install:
	@if [ -d "vosk-model-pt" ]; then \
		echo "> Vosk model already exists. Skipping download."; \
	else \
		echo "> Downloading Vosk model..."; \
		curl -o ./vosk-model-pt.zip https://alphacephei.com/vosk/models/vosk-model-pt-fb-v0.1.1-20220516_2113.zip; \
		unzip vosk-model-pt.zip -d .; \
		mv -y vosk-model-pt-fb-v0.1.1-20220516_2113 vosk-model-pt; \
		rm vosk-model-pt.zip; \
	fi

	@echo "> Setting up Python virtual environment and installing dependencies..."
	python3 -m venv .venv
	.venv/bin/pip install -e .

vosk:
	@echo "> Running the application..."

whisper:
	@echo "> Running the Whisper application..."
	source .venv/bin/activate && \
	wlk run --model medium --direct-translation --language pt