export const aiTools = [
  { 
    id: 1, 
    name: 'Cloudflare', 
    description: 'A service that helps keep your website fast and secure. It also lets you claim free website names to test your projects.', 
    category: 'Hosting & Deployment', 
    url: 'https://dash.cloudflare.com',
    freeTier: 'Unlimited bandwidth, basic DDoS protection, free SSL, 100K worker requests/day.',
    paidTier: 'Pro ($20/mo): Advanced firewall, image optimization, faster routing.',
    isUsedByMe: true
  },
  { 
    id: 2, 
    name: 'Vercel', 
    description: 'A platform that automatically takes your website code and puts it live on the internet so people can visit it.', 
    category: 'Hosting & Deployment', 
    url: 'https://vercel.com',
    freeTier: 'Personal use, 100GB bandwidth, 50 domains, 100 hours of serverless function execution.',
    paidTier: 'Pro ($20/mo/user): Commercial use, 1TB bandwidth, increased build minutes, team collaboration.',
    isUsedByMe: true
  },
  { 
    id: 3, 
    name: 'Railway', 
    description: 'A simple way to put your apps and databases on the internet without needing to be an expert in managing servers.', 
    category: 'Hosting & Deployment', 
    url: 'https://railway.app',
    freeTier: '$5/mo free credit (approx 500 hours/mo for a standard lightweight container).',
    paidTier: 'Pay-as-you-go based on exact CPU and RAM usage once credits run out.',
    isUsedByMe: true
  },
  { 
    id: 4, 
    name: 'Wrangler', 
    description: 'A tool that helps your computer talk directly to Cloudflare, making it easy to publish your work online.', 
    category: 'Hosting & Deployment', 
    url: 'https://developers.cloudflare.com/workers/wrangler/',
    freeTier: '100% free and open-source CLI tool.',
    paidTier: 'N/A (Costs apply only to the Cloudflare services it deploys to).',
    isUsedByMe: true
  },
  { 
    id: 5, 
    name: 'Supabase', 
    description: 'A secure digital filing cabinet to store your app\'s data, like user information, passwords, and uploaded files. (Project ID: jdnovdkuqskjzvzvlcwk)', 
    category: 'Backend & Data', 
    url: 'https://supabase.com',
    freeTier: '500MB DB space, 1GB file storage, 50,000 monthly active users for auth, 2 active projects.',
    paidTier: 'Pro ($25/mo): 8GB DB, 100GB storage, 100,000 MAU, no project pausing.',
    isUsedByMe: true
  },
  { 
    id: 6, 
    name: 'Resend', 
    description: 'A tool that automatically sends reliable and professional emails to your users, like welcome messages or password resets.', 
    category: 'Backend & Data', 
    url: 'https://resend.com',
    freeTier: '3,000 emails/month, 1 custom domain, 1 day log retention.',
    paidTier: 'Pro ($20/mo): 50,000 emails/month, multiple domains, 3 days log retention.',
    isUsedByMe: true
  },
  { 
    id: 7, 
    name: 'Clerk', 
    description: 'A service that instantly adds beautiful "Sign Up" and "Log In" screens to your app and keeps user accounts safe.', 
    category: 'Auth', 
    url: 'https://clerk.com',
    freeTier: '10,000 Monthly Active Users (MAU), unlimited social logins.',
    paidTier: 'Pro ($25/mo + $0.02/user): Custom domains, removal of Clerk branding, B2B features.',
    isUsedByMe: true
  },
  { 
    id: 8, 
    name: 'PostHog', 
    description: 'A dashboard that shows you exactly how people are using your app, like what buttons they click and where they get stuck.', 
    category: 'Product Analytics', 
    url: 'https://posthog.com',
    freeTier: '1 million events/month, 5,000 session recordings/month, unlimited seats.',
    paidTier: 'Pay-as-you-go per event/recording beyond the generous free limits. Advanced analytics.',
    isUsedByMe: false
  },
  { 
    id: 9, 
    name: 'Antigravity', 
    description: 'An advanced artificial intelligence assistant that helps you write code and build software just by describing what you want.', 
    category: 'Agentic IDE', 
    url: 'https://idx.dev/',
    freeTier: 'N/A (Currently available as an internal/preview toolchain).',
    paidTier: 'N/A (Currently available as an internal/preview toolchain).',
    isUsedByMe: true
  },
  {
    id: 10,
    name: 'Codex (OpenAI)',
    description: 'An AI that listens to your plain English instructions and instantly translates them into working computer code.',
    category: 'Agentic IDE',
    url: 'https://openai.com/blog/openai-codex',
    freeTier: 'Basic code generation is available for free within standard ChatGPT.',
    paidTier: 'Pay-as-you-go API credits for developers, or via GitHub Copilot subscription ($10/mo).',
    isUsedByMe: true
  },
  {
    id: 11,
    name: 'Claude Code',
    description: 'A highly intelligent AI assistant that lives directly in your computer\'s terminal to help you write, edit, and fix complex code.',
    category: 'Agentic IDE',
    url: 'https://www.anthropic.com',
    freeTier: 'N/A (Currently requires connecting a paid Anthropic account).',
    paidTier: 'Pay-as-you-go based on exactly how many questions you ask and how much code it writes for you.',
    isUsedByMe: true
  },
  {
    id: 12,
    name: 'Stitch (Google)',
    description: 'An AI design tool by Google that automatically generates beautiful user interfaces for your websites and mobile apps.',
    category: 'Design',
    url: 'https://stitch.withgoogle.com/',
    freeTier: 'Currently available for free while it is in Beta.',
    paidTier: 'Pricing has not been announced yet (Free during Beta).',
    isUsedByMe: true
  },
  {
    id: 13,
    name: 'Google Flow Music',
    description: 'An AI-powered music studio by Google that lets you produce full songs, write lyrics, and adjust instruments just by chatting with an AI assistant.',
    category: 'Audio',
    url: 'https://flowmusic.app',
    freeTier: 'Available for free for personal use to start creating your own songs.',
    paidTier: 'Paid subscriptions offer more credits and commercial usage rights for the generated tracks.',
    isUsedByMe: true
  },
  {
    id: 14,
    name: 'Firebase',
    description: 'An all-in-one platform by Google that hosts your website, stores your files, and handles user logins securely.',
    category: 'Hosting & Deployment',
    url: 'https://firebase.google.com/',
    freeTier: 'Generous free tier with 10GB hosting storage, real-time databases, and secure authentication.',
    paidTier: 'Blaze Plan (Pay-as-you-go) for advanced usage, serverless cloud functions, and massive scale.',
    isUsedByMe: true
  },
  {
    id: 15,
    name: 'Ollama',
    description: 'A powerful tool that lets you download and run advanced AI models directly on your own computer. It works entirely offline, keeping all your data completely private.',
    category: 'Local AI',
    url: 'https://ollama.com/',
    freeTier: '100% Free and open-source. Run as many models as your hardware can handle with zero limits or API costs.',
    paidTier: 'Completely free forever with no paid tiers.',
    isUsedByMe: true
  },
  {
    id: 16,
    name: 'Suno',
    description: 'An AI music generation platform that allows you to easily create realistic songs, including vocals and instrumentation, from simple text prompts.',
    category: 'Audio',
    url: 'https://suno.com/',
    freeTier: 'Basic tier with limited daily credits for generating a few songs.',
    paidTier: 'Pro and Premier plans offer more credits, commercial terms, and faster generation.',
    isUsedByMe: true
  },
  {
    id: 17,
    name: 'Agent QA',
    description: 'A task-based QA harness and MCP server for testing web and mobile application workflows.',
    category: 'Testing & QA',
    url: 'https://github.com/vostride/agent-qa',
    freeTier: 'The npm package is available without an Agent QA subscription under FSL-1.1-ALv2 (source-available, not OSI open source); each release converts to Apache-2.0 after two years.',
    paidTier: 'Agent QA has no separate paid tier; configured model, browser, or device providers may charge separately.',
    isUsedByMe: false
  }
];
