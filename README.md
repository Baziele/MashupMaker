# MashupMaker

A modern web application for creating unique song mashups by combining lyrics from different songs with manual control or AI assistance.

## Features

### Manual Creation

-   Search songs using Genius API
-   Real-time lyrics fetching from official sources
-   Interactive lyrics selection interface
-   Continuous section selection with preview
-   Custom mashup title creation

### AI-Powered Creation

-   Mood-based song combinations
-   Smart lyric section selection
-   Multiple mood options (Energetic, Romantic, Chill, Party, Summer, Nighttime)
-   AI-driven composition process
-   Automatic version generation

### General Features

-   Responsive modern UI with gradient designs
-   Real-time search with debouncing (1-second delay)
-   Progress tracking during mashup creation
-   Multiple version support (Main, Extended, Radio Edit)
-   Mashup sharing and downloading capabilities
-   Personal mashup library management

## Technical Stack

-   **Frontend Framework**: Next.js 14+ with React
-   **Styling**: Tailwind CSS with shadcn/ui components
-   **Lyrics API**: Genius API
-   **State Management**: React Hooks and Context
-   **Audio Processing**: Custom processing pipeline
-   **TypeScript**: Full type safety with custom type definitions

## Getting Started

### Prerequisites

1. Node.js (v16 or higher)
2. Genius API Access Token

### Environment Setup

1. Clone the repository
2. Create a `.env` file with the following variables:

```env
GENIUS_ACCESS_TOKEN=your_access_token_here
```

To get your Genius API access token:
1. Visit https://genius.com/api-clients
2. Create a new API client
3. Copy your access token

### Installation

```bash
npm install
# or
pnpm install
```

### Development

```bash
npm run dev
# or
pnpm dev
```

The application will be available at `http://localhost:3000`

## Project Structure

-   `/app` - Main application routes and server actions
    -   `/actions` - Server actions for API integrations
        -   `searchAction.ts` - Generic song search interface
        -   `geniusAction.ts` - Genius API implementation
    -   `/create` - Mashup creation pages (manual/auto)
    -   `/mashup` - Mashup player and sharing
    -   `/my-mashups` - Personal library management
-   `/components` - Reusable React components
    -   `/ui` - Shared UI components
-   `/types` - TypeScript type definitions
-   `/public` - Static assets
-   `/styles` - Global styles and theme configuration

## Features in Detail

### Song Search

-   Integrated with Genius API for accurate lyrics
-   Smart debouncing to prevent API overload
-   Comprehensive song metadata
-   Clean lyrics formatting

### Lyrics Selection

-   Interactive modal interface
-   Continuous section selection
-   Real-time preview
-   Section management
-   Clean, formatted lyrics display

### Mashup Generation

-   Progress tracking with stages
-   Version management
-   Quality control
-   Export options

### Player Features

-   Custom audio player interface
-   Version switching
-   Volume control
-   Progress tracking
-   Download and share options

## API Usage

The application uses the Genius API to fetch accurate song lyrics and metadata. The implementation is abstracted through a generic song search interface, making it easy to switch to different lyrics providers if needed.

### Rate Limits

Genius API has rate limits that you should be aware of:
- 1000 requests per hour
- Lyrics scraping should be respectful of the source website's robots.txt

## Contributing

We welcome contributions! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

-   Built with [shadcn/ui](https://ui.shadcn.com/) components
-   Icons from [Lucide](https://lucide.dev/)
-   Lyrics provided by [Genius](https://genius.com/)
-   Gradient designs inspired by modern web trends
