import type { FaqItem } from "@/lib/pathways"

export const bookFaqs: readonly FaqItem[] = [
  {
    question: "Is there a fee for the strategy session?",
    answer: "Yes. There is a $100 fee for the one-hour strategy session.",
  },
  {
    question: "What should I prepare beforehand?",
    answer:
      "Complete the short intake form with your education, work history, publications, awards, media coverage, and any other achievements relevant to your field. A current CV and links to your published work or profiles help as well. Also bring a clear sense of your goals, such as your timeline and whether you are in the US or abroad. The more complete your intake is, the more specific our feedback can be during the 60 minutes.",
  },
  {
    question: "Will I get a final answer on whether I qualify?",
    answer:
      "You will get an honest, specific assessment of where your profile stands, which pathway fits it best, where your evidence is already strong, and where the gaps are. Final decisions on any petition are made by USCIS, so no consultation, ours or anyone else's, can guarantee an outcome. We will tell you plainly what we see rather than what you might hope to hear.",
  },
  {
    question: "What happens after the session if I want to move forward?",
    answer:
      "We will walk you through what working together looks like, including scope, timeline, and fees, so you can decide with full information. If you choose to proceed, we prepare a written service agreement and begin with evidence strategy and petition preparation. There is no obligation to continue after the session, and you keep your assessment either way.",
  },
  {
    question: "Do I need to be in the US to book a session?",
    answer:
      "No. We work with clients wherever they are based, and sessions are held by video call. The petitions we prepare, such as EB-1A and EB-2 NIW, can be filed from anywhere. Where you complete the later steps toward permanent residence depends on your circumstances at that stage, and we will cover what that looks like for you during the session.",
  },
]

export const sessionSteps = [
  {
    icon: "/images/book/papers-text.svg",
    title: "Share Your Background",
    body: "You’ll complete a short intake form covering your education, career, and achievements. This gives us the context to prepare before your session.",
  },
  {
    icon: "/images/book/search-text.svg",
    title: "Have the Conversation",
    body: "We'll review your profile, explore the pathway that fit best, and give you an honest assessment based on your career and available evidence.",
  },
  {
    icon: "/images/book/badge-like.svg",
    title: "Leave With a Clear Next Step",
    body: "You'll know which pathway to pursue, what evidence to prioritize, and what needs to happen next if you decide to move forward with us.",
  },
] as const

export const sessionFits = [
  "Are unsure which of the EB-1A or EB-2 NIW pathway fits your background",
  "Want an honest assessment before investing time and money into a full petition",
  "Have a general sense of your achievements but haven't organized them into a case yet",
] as const
