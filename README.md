# AI Study Explainer

An AI-powered web app that helps students understand study topics. Enter any topic and get a simple, student-friendly explanation powered by the Gemini API.

## Project Description

Students often struggle when they encounter a topic they don't understand. Instead of searching across multiple websites, this tool provides instant, clear explanations. The app uses Google's Gemini AI to generate concise, student-appropriate explanations for any study topic (e.g., Photosynthesis, Newton's Laws, Binary Search).

## How the AI API is Used

- **API**: [Google Gemini API](https://ai.google.dev/gemini-api/docs) via the `@google/genai` JavaScript SDK
- **Model**: `gemini-2.0-flash` (free tier compatible)
- **Prompt engineering**: The system sends a structured prompt asking the AI to explain the topic in simple terms suitable for students, keeping the response concise and clear
- **Flow**: Topic is sent to the server, which calls the Gemini API and returns the generated explanation to the client

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-study-explainer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure the API key**
   - Get a free API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
   - Copy `.env.example` to `.env.local`
   - Add your key: `GEMINI_API_KEY=your_key_here`

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment (Vercel)

1. Push the project to GitHub
2. Import the repository in [Vercel](https://vercel.com)
3. Add the environment variable: `GEMINI_API_KEY` with your API key
4. Deploy

Live link: `https://your-project.vercel.app`

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Gemini API (free tier)
