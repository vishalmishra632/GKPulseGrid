export type FaqItem = { question: string; answer: string };
export type FaqCategory = { label: string; items: FaqItem[] };

export const faqIntro = {
  eyebrow: "FAQ",
  title: "Questions,",
  titleAccent: "answered",
  subtitle:
    "Straight answers on how we work, what we cover, and how we support you — no fine print. Don't see yours? Just ask.",
};

export const faqCategories: FaqCategory[] = [
  {
    label: "Working with us",
    items: [
      {
        question: "What does GKPulseGrid actually do?",
        answer:
          "We handle security, networking, and communications under one roof: CCTV and surveillance, alarms and access control, structured cabling and IT networking, business phone systems (VoIP), plus websites and AI chatbots. It's all run by one local, Canadian-owned team, so you're not juggling three separate vendors who don't talk to each other.",
      },
      {
        question: "Why one company instead of hiring separate trades?",
        answer:
          "When your cameras, network, and phones are installed by different companies, a single problem turns into a finger-pointing match while nothing gets fixed. With us, one accountable team designs and installs the whole thing, so when something needs attention there's exactly one number to call and no one to blame but us.",
      },
      {
        question: "Do you really build websites and AI chatbots too, or is that a side gig?",
        answer:
          "Yes, we build both, and it's a core part of what we do rather than an afterthought. It fits the same idea as the rest of our work: the systems that run your business, from the front-door camera to the website that answers customer questions, come from one team that keeps them working together.",
      },
      {
        question: "How does getting a quote work, and is it free?",
        answer:
          "Getting a quote is free, with no obligation to move forward. We start by understanding your site and what you're trying to protect or improve, then put together a clear scope and price so you know exactly what you're paying for before any work begins.",
      },
    ],
  },
  {
    label: "Scope & coverage",
    items: [
      {
        question: "What areas do you serve?",
        answer:
          "We're a locally owned Canadian company and serve businesses in our region directly. If you're not sure whether your location is in range, reach out and we'll tell you straight — and if it's a stretch we'll point you toward a better fit rather than overpromise.",
      },
      {
        question: "Do you serve residential and commercial, or just one?",
        answer:
          "We lean commercial, since businesses are where our multi-system approach pays off most: cameras, access control, networking, and phones all working together. We do take on residential work too, so if it's a home project just ask and we'll be honest about whether we're the right team for it.",
      },
      {
        question: "Do the security, network, and phone systems actually integrate?",
        answer:
          "Yes, and that's the whole point of having one team build them. Because we design the cabling, network, cameras, access control, and phones together, they share the same backbone and are set up to work as one system instead of four islands that happen to sit in the same building.",
      },
    ],
  },
  {
    label: "Service & support",
    items: [
      {
        question: "Do you offer 24/7 monitoring?",
        answer:
          "Yes, we can set up round-the-clock monitoring for your alarm and security systems so incidents get a response even when your building is empty. We'll walk you through the monitoring options during the quote so you pick the level of coverage that fits your risk, not a package you don't need.",
      },
      {
        question: "What warranties or guarantees do you offer on the work and equipment?",
        answer:
          "We stand behind our workmanship, and the equipment we install carries the manufacturer's warranty on top of that. If something we installed isn't performing the way it should, we come back and make it right rather than sending you off to argue with a supplier.",
      },
      {
        question: "What are your typical response times when something goes wrong?",
        answer:
          "Because we're local, we can usually respond quickly, and urgent issues like a down security system get priority over routine requests. When we scope your project we set clear expectations on response times, so you know what to count on before you ever need us.",
      },
      {
        question: "Will you service a system you didn't install?",
        answer:
          "Yes, we take on systems other companies put in, whether you've been left without support or just want one team handling everything going forward. We'll assess what you already have, tell you honestly what's worth keeping versus replacing, and take over from there.",
      },
    ],
  },
];

export const faqCta = {
  title: "Still have",
  titleAccent: "questions?",
  body: "Ask us anything about your site, your systems, or your options. We'll give you a straight answer — and a free quote if you want one.",
  cta: { label: "Get in touch", href: "/contact" },
};
