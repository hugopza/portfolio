export interface WeeklyPost {
  slug: string;
  title: string;
  date: string;
  summary: string;
  published: boolean;
  sections: {
    title: string;
    paragraphs: string[];
    links?: { label: string; href: string }[];
  }[];
}

// Add entries here using the example in README.md. Only published entries get pages.
export const weeklyPosts: WeeklyPost[] = [
  {
    slug: "week-7-crowdmatch",
    title: "Week 7: CrowdMatch",
    date: "2026-12-22",
    summary: "A new project about artists and venues, and an honest answer about what the data allows.",
    published: true,
    sections: [
      {
        title: "CrowdMatch",
        paragraphs: [
          "It started last Sunday with a simple question: how many followers of a music venue also follow a given artist? I built an engine that compares two lists of followers and tested it with synthetic data.",
          "The feasibility study gave a clear answer: today I found no acceptable source that gives this number for accounts you don’t own. So the tool doesn’t download anything from Instagram. It compares lists that their owners export themselves, and it says so when a result can’t be verified.",
          "On Monday I added a radar to CrowdMatch: a first version that suggests emerging artists to look into, using open sources like Wikipedia page views and MusicBrainz. It is still an experiment: attention on Wikipedia is not the same as people buying tickets.",
        ],
        links: [{ label: "CrowdMatch on GitHub", href: "https://github.com/hugopza/crowdmatch" }],
      },
      {
        title: "In AI this week",
        paragraphs: [
          "Anthropic released Claude Opus 5.6 and Claude Sonnet 5.6 on Monday, at the same prices as the previous versions. Sonnet 5.6 is also the new default model on Claude’s free plan, so better models are reaching people who don’t pay for them.",
        ],
        links: [
          {
            label: "Introducing Claude Opus 5.6 and Claude Sonnet 5.6",
            href: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6",
          },
        ],
      },
    ],
  },
  {
    slug: "week-6-videos-running-and-a-game-idea",
    title: "Week 6: Videos, running and a game idea",
    date: "2026-12-18",
    summary: "Starting viral-studio, taking Stride to version 0.7.0 and exploring what it takes to make a game.",
    published: true,
    sections: [
      {
        title: "viral-studio",
        paragraphs: [
          "This week I started viral-studio, a pipeline that makes short animated explainer videos in Spanish. Coding agents research the topic, write the script and plan the scenes. Then code takes care of the animation, sound and quality checks. Each claim needs a source or has to be marked as unverified, or the build stops.",
          "The narration took several tries. I tested different synthetic voices and rewrote scripts so they sound better out loud. By the end of the week I was already researching how to structure longer videos.",
        ],
      },
      {
        title: "Stride 0.7.0",
        paragraphs: [
          "Stride began as a route generator and is now a training app for runners preparing a race. Its training engine went from 0.5.0 to 0.7.0 this week. Version 0.6.0 let runners move a session to any day ahead and prepared the app for testers, and 0.7.0 improved how the plan adapts after a break.",
        ],
        links: [{ label: "Stride on GitHub", href: "https://github.com/hugopza/stride-routes" }],
      },
      {
        title: "Trying a game factory",
        paragraphs: [
          "I also explored making small games for Steam with the help of agents. For now there is no game, only the groundwork: market research, some concepts, a comparison of engines and a roadmap.",
        ],
      },
      {
        title: "In AI this week",
        paragraphs: [
          "Google released Gemini Helium, a faster and cheaper model for high-volume work and subagents. Google says it matches the top intelligence score of Gemini Hydrogen with over 40% fewer output tokens. Efficiency matters a lot when several agents work at the same time.",
        ],
        links: [
          {
            label: "Introducing Gemini Helium",
            href: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/",
          },
        ],
      },
    ],
  },
  {
    slug: "week-5-organising-the-job-search",
    title: "Week 5: Organising the job search",
    date: "2026-12-08",
    summary: "A new project to keep job offers, companies and applications in one place.",
    published: true,
    sections: [
      {
        title: "yourNextRoute",
        paragraphs: [
          "Looking for a job means juggling offers from different sites, companies I want to keep an eye on and applications at different stages. I was keeping track of it all in scattered notes, so this week I started building a dashboard to bring it together.",
          "The idea is a personal hub: an aggregator that pulls offers from job boards, a place to discover companies and a simple CRM to follow each application. Later on, an assistant will help tailor CVs and messages, but I make the decisions and I hit send.",
        ],
      },
      {
        title: "Foundations first",
        paragraphs: [
          "Right now the focus is on the base: authentication, the user profile and the first connectors to job boards. The stack is React and TypeScript on the front end, FastAPI and PostgreSQL on the back end, all running locally with Docker.",
        ],
        links: [{ label: "yourNextRoute on GitHub", href: "https://github.com/hugopza/yournextroute" }],
      },
      {
        title: "In AI this week",
        paragraphs: [
          "Over the weekend, Bloomberg reported that Apple is considering an App Store for AI agents, where installing an app could also add its own agent. Nothing is confirmed yet, but it shows how agents are starting to change the way we think about apps.",
        ],
        links: [
          {
            label: "Apple weighs an App Store for AI agents",
            href: "https://www.iclarified.com/104130/apple-considers-an-app-store-for-ai-agents-gurman",
          },
        ],
      },
    ],
  },
  {
    slug: "week-4-relax-no-code",
    title: "Week 4: Relax, no code",
    date: "2026-12-02",
    summary: "A week off after the demo, and a plan to study for an AWS certification.",
    published: true,
    sections: [
      {
        title: "Recharging",
        paragraphs: [
          "After the Fitsee demo I took the week off. No code, no agents, just time to rest and clear my head before the next thing.",
        ],
      },
      {
        title: "Next goal: AWS",
        paragraphs: [
          "I also used the calmer days to start organising my study plan for the AWS Certified Solutions Architect – Associate (SAA-C03). I want a solid foundation in designing systems on the cloud, and the certification is a good way to give that learning some structure.",
        ],
      },
      {
        title: "In AI this week",
        paragraphs: [
          "Amazon released Ergo, its first open-weight model, focused on coding and agents. It can be downloaded for free, and it shows that strong models for coding agents are no longer only available through closed APIs.",
        ],
        links: [{ label: "Amazon Ergo", href: "https://aws.amazon.com/products/ergo/" }],
      },
    ],
  },
  {
    slug: "week-3-fitsee-demo",
    title: "Week 3: Fitsee demo",
    date: "2026-11-25",
    summary: "Presenting the first Fitsee demo after two intense weeks of work.",
    published: true,
    sections: [
      {
        title: "Showing it to people",
        paragraphs: [
          "This week I presented the Fitsee demo. Until now it had only lived on my computer, so putting it in front of other people was a good test of what actually comes across and what still needs explaining.",
          "To prepare it I put together a demo store video and a comparator that shows a garment in three sizes, with photo, simulation and stretch views, along with a per-measurement fit score.",
        ],
      },
      {
        title: "What comes next",
        paragraphs: [
          "The feedback helped me prioritise. The next steps are making the body scan from the phone simpler and getting the simulation closer to how garments really behave.",
        ],
      },
      {
        title: "In AI this week",
        paragraphs: [
          "Reports this week said Anthropic has delayed the pretraining of its next model to strengthen security and alignment first. It is a sign that, at the frontier, safety is starting to set the pace of new releases.",
        ],
        links: [
          { label: "AI news roundup, 23–27 Nov", href: "https://warigonganga.substack.com/p/ai-this-week-nov-27-2026" },
        ],
      },
    ],
  },
  {
    slug: "week-2-claude-code-and-codex",
    title: "Week 2: Claude Code + Codex",
    date: "2026-11-18",
    summary: "Working on Fitsee with two coding agents side by side.",
    published: true,
    sections: [
      {
        title: "Two agents, one project",
        paragraphs: [
          "This week I started combining Claude Code and Codex on Fitsee. Each one takes on different tasks, and I use one to review what the other has done. Having a second perspective catches mistakes I would have missed.",
          "It has changed how I work. I spend less time writing code line by line and more time defining tasks clearly, reviewing results and deciding what goes in.",
        ],
      },
      {
        title: "Fitsee keeps moving",
        paragraphs: [
          "With this setup, progress on Fitsee sped up a lot: cloth simulation, fit maps and the first version of the landing page, all in the same week.",
        ],
      },
      {
        title: "In AI this week",
        paragraphs: [
          "OpenAI released GPT-6.2 Astra, for complex professional work, and GPT-6.2 Sol, a cheaper model for everyday tasks. Both arrived in Codex, so I got to try them in the same week I started using it.",
        ],
        links: [
          {
            label: "Introducing GPT-6.2 Astra and Sol",
            href: "https://openai.com/index/introducing-gpt-6-2-astra-sol/",
          },
        ],
      },
    ],
  },
  {
    slug: "week-1-back-to-fitsee",
    title: "Week 1: Back to Fitsee",
    date: "2026-11-11",
    summary: "Picking Fitsee up again and trying a new way to orchestrate coding agents.",
    published: true,
    sections: [
      {
        title: "Picking it up again",
        paragraphs: [
          "After some time away, I went back to Fitsee, my virtual fitting room project. The first step was reviewing where I had left it and deciding what to focus on to get it to a version I could show.",
        ],
      },
      {
        title: "Trying herdr",
        paragraphs: [
          "I also started using herdr, an orchestrator for coding agents. Instead of working with a single agent, I can split the work into tasks and run several in parallel while I follow their progress.",
          "It takes some getting used to, but it made me think more about how I break down a project before writing any code.",
        ],
      },
      {
        title: "In AI this week",
        paragraphs: [
          "Anthropic launched Claude Fable 5.2 and Claude Mythos 5.2, its most capable models so far for demanding technical work such as coding and long agent tasks.",
        ],
        links: [{ label: "Anthropic news", href: "https://www.anthropic.com/news" }],
      },
    ],
  },
  {
    slug: "week-0-hello-world",
    title: "Week 0: Hello World!",
    date: "2026-11-06",
    summary: "A small space to share what I’m building, trying and learning.",
    published: true,
    sections: [
      {
        title: "Hello World!",
        paragraphs: [
          "Projects usually show the result. I wanted a place for everything that happens along the way: ideas, experiments, things that work and things that need another try.",
          "That’s what Weekly is for. I’ll share AI developments that catch my attention, updates on my projects and notes on what I’m learning. Short entries, with links when there’s something worth exploring further.",
        ],
      },
      {
        title: "Starting at zero",
        paragraphs: [
          "I started programming to solve small problems in my own day-to-day life. That curiosity still drives most of what I build, and I’d like these notes to reflect it.",
          "This is the first entry. More to come as I go.",
        ],
      },
    ],
  },
];

export const publishedPosts = weeklyPosts.filter((post) => post.published).sort((a, b) => b.date.localeCompare(a.date));

export function formatPostDate(date: string) {
  const monday = new Date(`${date}T00:00:00Z`);
  const weekday = monday.getUTCDay() || 7;
  monday.setUTCDate(monday.getUTCDate() - weekday + 1);
  const sunday = new Date(monday);
  sunday.setUTCDate(sunday.getUTCDate() + 6);
  const formatter = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  return formatter.formatRange(monday, sunday);
}
