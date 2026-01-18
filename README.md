# Gemini File Store Manager

A beautiful, modern web interface for managing Google Gemini File Stores. Built with React, TypeScript, and Tailwind CSS, featuring an Apple-inspired glass morphism design.

![Gemini File Store Manager](https://via.placeholder.com/800x400?text=Gemini+File+Store+Manager)

## Features

- 🗂️ **Store Management** - Create, view, and delete file stores
- 📄 **Document Management** - Upload and delete documents within stores
- 💬 **AI Chat** - Chat with your documents using Gemini AI
- 🎨 **Modern UI** - Apple-inspired glass morphism design with smooth animations
- 🌙 **Dark Theme** - Beautiful dark interface with subtle gradients

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [n8n](https://n8n.io/) instance (cloud or self-hosted)
- [Google AI Studio API Key](https://aistudio.google.com/apikey)

## Quick Start

### 1. Set Up n8n Workflow

1. Import the `n8n-workflow.json` workflow into your n8n instance
2. Set the `GEMINI_API_KEY` environment variable in your n8n instance:
   - Go to **Settings** → **Variables**
   - Add: `GEMINI_API_KEY` = `your-gemini-api-key`
3. Activate the workflow
4. Copy the webhook URL (it will be something like `https://your-instance.app.n8n.cloud/webhook/gemini-api`)

### 2. Configure the Frontend

1. Clone this repository:
   ```bash
   git clone https://github.com/your-username/gemini-file-store-manager.git
   cd gemini-file-store-manager
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```

4. Edit `.env` and add your n8n webhook URL:
   ```
   VITE_WEBHOOK_URL=https://your-instance.app.n8n.cloud/webhook/gemini-api
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

6. Open your browser and navigate to `http://localhost:8888`

## Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_WEBHOOK_URL` | Your n8n webhook URL | Yes |

### n8n Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Your Google AI Studio API key | Yes |

## Project Structure

```
├── src/
│   ├── components/       # React components
│   │   ├── ChatInterface.tsx
│   │   ├── CreateStoreDialog.tsx
│   │   ├── DocumentCard.tsx
│   │   ├── DocumentList.tsx
│   │   ├── ErrorBanner.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── StoreCard.tsx
│   │   ├── StoreDetail.tsx
│   │   ├── StoreList.tsx
│   │   └── UploadDialog.tsx
│   ├── context/          # React context
│   │   └── AppContext.tsx
│   ├── services/         # API services
│   │   └── api.ts
│   ├── types/            # TypeScript types
│   │   └── index.ts
│   ├── App.tsx           # Main app component
│   ├── index.css         # Global styles
│   └── main.tsx          # Entry point
├── n8n-workflow.json         # n8n workflow
├── .env.example          # Environment variables template
└── package.json
```

## API Actions

The n8n workflow handles the following actions:

| Action | Description |
|--------|-------------|
| `list_stores` | List all file stores |
| `list_docs` | List documents in a store |
| `create_store` | Create a new file store |
| `upload` | Upload a document to a store |
| `delete_store` | Delete a file store |
| `delete_doc` | Delete a document |
| `chat` | Chat with documents using Gemini AI |

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Build Tool**: Vite
- **Routing**: React Router v6
- **Backend**: n8n workflow
- **AI**: Google Gemini API

## Design Features

- **Glass Morphism** - Frosted glass effect with backdrop blur
- **Smooth Animations** - Staggered fade-in, hover effects, and transitions
- **Typography** - Plus Jakarta Sans for headings, Inter for body text
- **Dark Theme** - Deep charcoal background with subtle mesh gradients

## Security Notes

- The Gemini API key is stored securely in n8n as an environment variable
- The frontend never sees or handles the API key directly
- All API calls go through the n8n webhook which adds the API key server-side
- CORS is handled by n8n

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Acknowledgments

- [Google Gemini](https://ai.google.dev/) for the AI capabilities
- [n8n](https://n8n.io/) for the workflow automation
- [Tailwind CSS](https://tailwindcss.com/) for the styling utilities
