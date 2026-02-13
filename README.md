# Simple OpenAI Chatbot (Frontend + Backend)

## Overview

This project is a simple full-stack chatbot web app built with:
- Node.js + Express (backend)
- Vanilla HTML/CSS/JS (frontend)
- OpenAI Responses API

It supports both:
- API Mode (when OPENAI_API_KEY is present)
- $0 Mode (mock responses when no API key exists)

---

## Installation

1. Install dependencies:

npm install

2. Run the server:

node server.js

3. Open:

http://localhost:3000

---

## $0 Mode (Required)

If no OPENAI_API_KEY is defined in the .env file, the backend loads responses from `mockResponse.json`.  
This ensures the chatbot works completely free.

---

## API Mode (Optional)

If an OPENAI_API_KEY exists, the backend sends the user message and conversation history to the OpenAI Responses API using model `gpt-4.1-mini`.

---

## Context Management

The frontend stores conversation history in a `history` array.  
Each time the user sends a message, the full history is sent to the backend.  
The backend forwards this conversation to the OpenAI model, allowing multi-turn context.  
This simulates thread-based conversation.

---

## ChatKit / AgentKit Concepts

- Sessions/Threads: The `history` array represents a session thread.
- Prompts: The four clickable buttons act as predefined prompts.
- Actions/Widgets: The prompt buttons function as simple UI widgets triggering actions.
- Backend Route: The `/chat` endpoint represents the model action handler.
