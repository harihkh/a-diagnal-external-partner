# React/Next.js Project with Button and Typography Components

This project demonstrates the usage of Button and Typography components from the eaf-web-components library in a Next.js application.

## Project Setup

The project was created using Next.js with TypeScript, Tailwind CSS, and ESLint.

## Installation

Install the eaf-web-components package:

```bash
npm install git+https://github.com/your-org/eaf-web-components.git
```

## Components

This project uses Button and Typography components from the external eaf-web-components library. The components are imported as follows:

```tsx
import { Button, Typography } from "eaf-web-components";
```

### Usage Examples

```tsx
import { Button, Typography } from "eaf-web-components";

// Button usage
<Button variant="primary" onClick={() => console.log('clicked')}>
  Click me
</Button>

// Typography usage
<Typography variant="h1">Main Heading</Typography>
<Typography variant="body1">Main paragraph text</Typography>
```

## Running the Project

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
└── app/
    ├── layout.tsx
    ├── page.tsx
    └── globals.css
```

## Note

The components are imported from the external `eaf-web-components` package. Make sure to provide the correct git repository URL for the package installation.

For the actual repository URL, replace `https://github.com/your-org/eaf-web-components.git` with the correct URL and run:

```bash
npm install git+https://github.com/your-actual-org/eaf-web-components.git
```
