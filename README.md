# Care Planning Portal

A web-based portal that guides users through **Advance Care Planning (ACP)**, with an integrated **MoCA (Montreal Cognitive Assessment)** cognitive screening for users over 65.

## How It Works

1. **Age Entry** - Users enter their age on the home page.
2. **Routing Logic**:
   - **65 or younger** → Proceed directly to the Advance Care Plan guide.
   - **Over 65** → Complete a brief MoCA cognitive screening first. A score of 26+ allows independent ACP completion.
3. **ACP Guide** - An interactive guide to help users document their advance care wishes.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) 16 (App Router)
- **Language**: TypeScript / React 19
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) 4
- **Charts**: [Recharts](https://recharts.org/)

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── page.tsx          # Home page (age entry & routing)
│   ├── layout.tsx        # Root layout
│   ├── moca/page.tsx     # MoCA cognitive assessment page
│   └── acp/page.tsx      # Advance Care Planning guide page
├── components/
│   ├── MoCAAssessment.tsx # MoCA assessment component
│   └── ACPGuide.jsx       # ACP guide component
```

## License

ISC
