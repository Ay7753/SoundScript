# SoundScript - Bridging Communication Gaps with AI-Powered Audio Analysis

**SoundScript** is an innovative project that transforms recorded audio conversations into concise, structured, and insightful analyses. Designed to overcome communication barriers, whether due to language differences or hearing impairments, SoundScript ensures seamless understanding of crucial conversations by providing accurate transcriptions and intelligent summaries.

## Problem Statement

In today's interconnected world, individuals often face significant communication challenges when dealing with recorded calls. These difficulties typically arise from unfamiliarity with the spoken language or an inability to clearly hear the audio, leading to critical information loss in both professional and personal settings. SoundScript addresses these issues by leveraging advanced AI to make audio content accessible and actionable.

## Features

**High-Accuracy Audio Transcription**: Convert a wide range of audio formats into precise text. The application automatically detects the language of your audio, making it versatile for any conversation.

**Intelligent Conversation Summarization**: Get clear, concise summaries of your transcribed conversations. Perfect for quickly grasping the key details, requests, and outcomes from any audio recording.

**Detailed Conversation Analysis**: Beyond just summarization, SoundScript provides a comprehensive analysis including:

   **Call Metadata**: Extracts original filename, estimated duration, and detected language.

   **Sentiment Analysis**: Categorizes overall sentiment (Positive, Negative, Neutral, Mixed) with justifications.

   **Speaker Estimation**: Estimates the number of distinct speakers and, where possible, infers speaking turns or approximate speaking times.

   **Cultural Context**: Identifies implied cultural norms or specific references within the conversation.

**Intuitive & Interactive UI**: A modern, dark-themed interface built with React, featuring dynamic elements, clear feedback, and a user-friendly flow.

**Robust Backend**: A Flask-based backend handles the heavy lifting of audio processing and AI model interactions, ensuring efficient and reliable performance.

## SoundScript UI

![SoundScript Application](Client/assets/NewSoundScript.JPG "SoundScript in Action")


## Architecture Diagram

![SoundScript Processing Pipeline](Client/assets/SoundScriptArchitecture.png "SoundScript Diagram Architecture")


## SoundScript Presentation Document

[Presentation Document for SoundScript](https://www.canva.com/design/DAGqy24Fguk/cx-2mlnbPuTOXo05qXmFZg/view?utm_content=DAGqy24Fguk&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=ha93a57e203)

## Project Structure

```bash

mvp/
├── SoundScript/
│   ├── Client/
│   │   ├── assets/
│   │   │   ├── NewSoundScript.JPG
│   │   │   └── SoundScriptArchitecture.png
│   │   ├── Docs/
│   │   │   └── A Tech Guide to SoundScript.pdf
│   │   ├── public/
│   │   │   ├── logos/
│   │   │   │   └── ... (your logo files)
│   │   │   ├── favicons/
│   │   │   │   └── ... (your favicon files)
│   │   │   └── index.html
│   │   ├── src/
│   │   │   ├── App.js
│   │   │   ├── App.css
│   │   │   └── ... (other JavaScript/CSS files, e.g., index.js, components, etc.)
│   │   ├── package.json
│   │   ├── package-lock.json
│   │   └── README.md
│   ├── Server/
│   │   ├── app.py
│   │   ├── requirements.txt
│   │   └── README.md
│   ├── .gitignore
│   └── README.md
```


## Quick Setup (High-Level)

To get the full SoundScript Pro application running, you will need to set up both the backend and frontend.

**1.Clone the Repository:**

```bash
git clone <this-repository-url>

cd <your-project-folder>/mvp/SoundScript/>
```

**2.Backend Setup**: Navigate to Server/ and follow the instructions in **Server/README.md**

**3.Frontend Setup**: Navigate to Client/ and follow the instructions in **Client/README.md**

## Technologies Used (Overall)

**Frontend**: React, HTML, CSS, React Icons

**Backend**: Python, Flask, OpenAI Whisper, Google Generative AI (Gemini API), python-dotenv

## Limitations & System Requirements

To ensure optimal performance and functionality, this application requires a robust system configuration. Specifically, the Whisper medium model used for audio transcription demands approximately 5GB of VRAM (Virtual RAM). Therefore, a powerful GPU is highly recommended for efficient processing. Without sufficient resources, transcription times may be significantly longer or the application may not function as expected.

