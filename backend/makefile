APP_NAME = "translation-platform-backend"

install:
	@echo "Downloading Vosk model..."
	curl -o ./vosk-model-pt.zip https://alphacephei.com/vosk/models/vosk-model-pt-fb-v0.1.1-20220516_2113.zip 
	unzip vosk-model-pt.zip -d .
	mv -y vosk-model-pt-fb-v0.1.1-20220516_2113 vosk-model-pt
	rm vosk-model-pt.zip

	@echo "Setting up Python virtual environment and installing dependencies..."
	python3 -m venv .venv
	.venv/bin/pip install -r requirements.txt

run:
	@echo "Running the application..."
	.venv/bin/python main.py