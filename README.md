# BVI Uniform Package Demo

A React demo application that showcases the [Body Volume Index (BVI) API](https://api.bodyvolume.com) uniform-package endpoint. Upload front and side images, enter subject details, and receive comprehensive body measurements.

## Features

- **Uniform Package API**: Integrates with `/api/V2/linear-measurement-services/uniform-package`
- **Test Mode**: Toggle to run without deducting API credits
- **Image Upload**: Front and side view image upload with preview
- **Subject Inputs**: Height (cm), weight (kg), and gender
- **Results Display**: Grouped measurement cards with human-readable labels
- **Error Handling**: Snackbar notifications for loading, success, and errors

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment**

   Copy `.env.example` to `.env` and add your BVI API key:

   ```bash
   cp .env.example .env
   ```

   Edit `.env`:

   ```
   VITE_API_KEY=your_api_key
   VITE_API_BASE_URL=https://api.bodyvolume.com
   ```

   Get an API key from [Body Volume Index](https://www.bodyvolume.com/).

3. **Run the app**

   ```bash
   npm run dev
   ```

4. **Build for production**

   ```bash
   npm run build
   ```

## Tech Stack

- **Vite** + **React** + **TypeScript**
- **Tailwind CSS** for styling
- **Shadcn** (Radix UI) components
- **Axios** for API requests
- **Sonner** for toast notifications

## Project Structure

```
src/
├── components/
│   ├── ui/              # Shadcn components
│   ├── layout/           # Header, etc.
│   ├── uniform-package/  # Form, ImageUpload, ResultsDisplay
│   └── MeasurementCard.tsx
├── config/env.ts
├── hooks/useUniformPackage.ts
├── services/api/
│   ├── client.ts         # Axios instance
│   └── uniform-package.ts
└── utils/
    ├── errorHandler.ts
    └── measurementLabels.ts
```

## Extensibility

The app is structured to add more BVI API endpoints later (e.g. `back-package`, `body-composition`). New services can be added under `src/services/api/` and wired into the UI.
