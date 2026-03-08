# Nexus AI - By Rafly

A modern, professional, and luxurious full-stack AI ChatBot application powered by NVIDIA's Qwen3.5-122B model.

![Nexus AI](/public/thumbnail.svg)

## Features

### 🎨 Design & UI
- **Dark theme** with gradient backgrounds (green/blue) and glassmorphism effects
- **Responsive layout** for mobile, tablet, and desktop
- **Message bubbles** with rounded corners, soft shadows, and smooth animations
- **Smooth scrolling** using Lenis with physics-based effects
- **Scroll-to-bottom button** that appears when content exceeds viewport
- **Typing indicator** with animated three dots while AI is processing

### 💬 Chat Functionality
- **NVIDIA API integration** (Qwen3.5-122B model) with streaming support
- **Real-time token-by-token** response display
- **Configurable model parameters** (max_tokens, temperature, top_p, etc.)
- **Chat history storage** to MongoDB (optional, toggleable)
- **State management** using Zustand
- **Data fetching** with React Query for caching and mutations

### 🛠️ Technical Features
- **Copy code blocks** with syntax highlighting and one-click copy
- **Input validation** with react-hook-form + Zod
- **Error handling** with proper HTTP status formatting
- **LocalStorage persistence** for preferences using Zustand persist
- **Open Graph metadata** for social media sharing
- **Type-safe** with TypeScript

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.1.6 | Framework with App Router, SSR, API routes |
| React | 19 | UI library |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 4.x | Utility-first CSS framework |
| shadcn/ui | 2.x | Customizable React components |
| Lucide React | 0.46 | Modern icons |
| Framer Motion | 11.x | Powerful animations |
| Lenis | 1.x | Smooth scrolling |
| GSAP | 3.x | Advanced animations |
| Zustand | 5.x | State management |
| React Query | 5.x | Data fetching & caching |
| React Hook Form | 7.x | Form handling |
| Zod | 3.x | Schema validation |
| Axios | 1.x | HTTP client |
| MongoDB | 6.x/8.x | Database |
| Mongoose | 8.x | MongoDB ODM |

## Project Structure

```
chatbot-ai/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # Chat API endpoint with streaming
│   ├── favicon.ico
│   ├── globals.css               # Global styles with glassmorphism
│   ├── layout.tsx                # Root layout with Open Graph metadata
│   ├── page.tsx                  # Main chat page
│   └── providers.tsx             # React Query provider
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   └── scroll-area.tsx
│   └── chat/
│       ├── ChatContainer.tsx
│       ├── ChatInput.tsx
│       ├── CodeBlock.tsx
│       ├── MessageBubble.tsx
│       ├── MessageList.tsx
│       ├── ScrollToBottomButton.tsx
│       └── TypingIndicator.tsx
├── lib/
│   ├── hooks/
│   │   ├── useChatStream.ts
│   │   └── useScrollToBottom.ts
│   ├── mongodb/
│   │   ├── connect.ts
│   │   └── models/
│   │       └── ChatSession.ts
│   ├── nvidia/
│   │   └── client.ts
│   ├── store/
│   │   └── chatStore.ts
│   └── utils/
│       └── cn.ts
├── public/
│   └── thumbnail.svg
├── .env.local                    # Environment variables
├── .env.local.example            # Example environment variables
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- NVIDIA API Key (get from [NVIDIA Build](https://build.nvidia.com/))
- MongoDB connection string (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd chatbot-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```bash
   NVIDIA_API_KEY=nvapi-your-api-key-here
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/nexus-ai
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## Build for Production

```bash
npm run build
npm start
```

## Configuration

### Model Parameters

You can customize the AI model parameters in the Zustand store (`lib/store/chatStore.ts`):

- `max_tokens`: Maximum tokens in response (default: 2048)
- `temperature`: Controls randomness (default: 0.7)
- `top_p`: Nucleus sampling parameter (default: 0.9)
- `frequency_penalty`: Reduces repetition (default: 0)
- `presence_penalty`: Encourages new topics (default: 0)

### MongoDB Integration

MongoDB storage is optional and can be toggled in the UI. When enabled, chat sessions are saved to MongoDB for persistence.

## API Routes

### POST /api/chat

Sends a message to the AI and receives a streaming response.

**Request Body:**
```json
{
  "messages": [
    {
      "role": "user",
      "content": "Hello!"
    }
  ],
  "modelParams": {
    "max_tokens": 2048,
    "temperature": 0.7,
    "top_p": 0.9
  },
  "saveToMongoDB": false
}
```

**Response:** Server-Sent Events (SSE) stream

## Features Breakdown

### Code Block Component
- Syntax highlighting for multiple languages
- One-click copy button
- Language detection
- Dark theme with VS Code+ style

### Message Bubbles
- User messages: Right-aligned with gradient background
- Bot messages: Left-aligned with glassmorphism effect
- Timestamp display
- Smooth entrance animations

### Chat Input
- Form validation with Zod
- Character limit (4000 chars)
- Loading state with spinner
- Send button with icon

### Scroll to Bottom
- Floating action button
- Appears when scrolled up
- Smooth scroll animation

## Deployment

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NVIDIA_API_KEY` | Yes | Your NVIDIA API key |
| `MONGODB_URI` | No | MongoDB connection string |

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

**Rafly** - [Nexus AI](https://nexus-ai-rafly.vercel.app)

## Acknowledgments

- [NVIDIA](https://build.nvidia.com/) for the AI models
- [Next.js](https://nextjs.org/) team for the amazing framework
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful components
- [Vercel](https://vercel.com/) for hosting

---

Built with ❤️ by Rafly
