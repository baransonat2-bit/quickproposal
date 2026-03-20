# QuickProposal

**AI-powered client proposals in seconds.**

Fill in your project details, choose a tone, and get a complete professional proposal — ready to copy and send.

---

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **OpenAI GPT-4o-mini** (with mock fallback if no key)
- Deploy-ready on **Vercel**

---

## Folder Structure

```
quickproposal/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── generate-proposal/
│   │   │       └── route.ts        # API route — calls OpenAI or mock
│   │   ├── generate/
│   │   │   └── page.tsx            # Proposal generator page
│   │   ├── globals.css             # Global styles + fonts
│   │   ├── layout.tsx              # Root layout + metadata
│   │   └── page.tsx                # Landing page
│   ├── components/
│   │   ├── Footer.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProposalOutput.tsx      # Renders the generated proposal
│   │   └── ProposalSkeleton.tsx    # Loading skeleton
│   └── lib/
│       ├── mockProposal.ts         # Fallback mock proposal generator
│       └── types.ts                # Shared TypeScript types
├── .env.example                    # Copy to .env.local and add your key
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## Local Development

### Prerequisites

- Node.js 18+
- npm or yarn

### Steps

**1. Clone or download the project**

```bash
git clone <your-repo-url>
cd quickproposal
```

**2. Install dependencies**

```bash
npm install
```

**3. Set up environment variables**

```bash
cp .env.example .env.local
```

Open `.env.local` and add your OpenAI API key:

```
OPENAI_API_KEY=sk-...your-key-here...
```

> **No API key?** No problem. If `OPENAI_API_KEY` is empty, QuickProposal automatically uses a realistic mock proposal. You can fully test the UI without any key.

**4. Run the development server**

```bash
npm run dev
```

**5. Open in browser**

```
http://localhost:3000
```

- Landing page: `http://localhost:3000`
- Generator: `http://localhost:3000/generate`

---

## Deploy to Vercel

### Option A — Vercel CLI (fastest)

**1. Install Vercel CLI**

```bash
npm i -g vercel
```

**2. Login**

```bash
vercel login
```

**3. Deploy from the project folder**

```bash
vercel
```

Follow the prompts (accept defaults). Vercel will auto-detect Next.js.

**4. Add your environment variable**

```bash
vercel env add OPENAI_API_KEY
```

Paste your key when prompted. Choose **Production**, **Preview**, and **Development**.

**5. Redeploy to apply the env var**

```bash
vercel --prod
```

---

### Option B — Vercel Dashboard (UI)

**1. Push your code to GitHub**

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/quickproposal.git
git push -u origin main
```

**2. Go to [vercel.com](https://vercel.com) and click "Add New Project"**

**3. Import your GitHub repository**

Vercel will auto-detect Next.js — no configuration needed.

**4. Add Environment Variable**

Before deploying, in the Vercel project settings under **Environment Variables**, add:

| Name | Value |
|------|-------|
| `OPENAI_API_KEY` | `sk-...your-key...` |

**5. Click Deploy**

Your app will be live at `https://your-project.vercel.app` in ~1 minute.

---

## Configuration

| Variable | Required | Description |
|---|---|---|
| `OPENAI_API_KEY` | No | Your OpenAI API key. If not set, mock proposals are used. |

---

## How It Works

1. User fills out the form on `/generate`
2. Form data is `POST`ed to `/api/generate-proposal`
3. If `OPENAI_API_KEY` is set → calls GPT-4o-mini with a structured prompt
4. If not → generates a realistic mock proposal from templates
5. Proposal is rendered section-by-section in the output panel
6. User copies and sends

---

## Customization

- **Change the AI model**: Edit `model` in `src/app/api/generate-proposal/route.ts`
- **Adjust the prompt**: Modify `systemPrompt` and `userPrompt` in the same file
- **Add more form fields**: Add to `ProposalFormData` type in `src/lib/types.ts`, then add the field to `src/app/generate/page.tsx` and update the prompt
- **Change colors**: Update `tailwind.config.ts` — primary accent is `#C8A96A`

---

## License

MIT — use freely for personal or commercial projects.
