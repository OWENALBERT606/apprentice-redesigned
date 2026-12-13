import {
  BookOpen,
  Droplets,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Laptop,
  type LucideIcon,
} from "lucide-react";

type Photo = {
  src: string;
  alt: string;
  /** Point of the photo to keep in view, e.g. "50% 30%". */
  focus?: string;
};

export type Program = {
  /** Web address: /programs/<slug> */
  slug: string;
  icon: LucideIcon;
  title: string;
  /** Which of the three goals on the About page it serves. */
  goal: string;
  summary: string;
  photo: Photo;
  secondPhoto: Photo;
  intro: string[];
  expect: { title: string; text: string }[];
};

/** Every program here gets a card on /programs and a page of its own. */
export const programs: Program[] = [
  {
    slug: "education-support",
    icon: BookOpen,
    title: "Education support",
    goal: "Social equity",
    summary:
      "School supplies, tutoring and scholarship opportunities for children who need them most.",
    photo: {
      src: "/photos/children-drawing.jpg",
      alt: "Children around a table drawing with colored pencils",
    },
    secondPhoto: {
      src: "/photos/school-lunch.jpg",
      alt: "Schoolchildren in uniform lining up with their plates",
      focus: "50% 62%",
    },
    intro: [
      "A place in school changes what a child can do next. For many families, the cost of supplies and fees keeps that place out of reach.",
      "This program helps children start school, keep up once they are there, and carry on for as long as they can.",
    ],
    expect: [
      {
        title: "School supplies",
        text: "The basics a child needs to sit down and learn.",
      },
      {
        title: "Tutoring",
        text: "Extra help for children who have missed school or fallen behind.",
      },
      {
        title: "Scholarship opportunities",
        text: "Support for children whose families can't cover the cost.",
      },
    ],
  },
  {
    slug: "youth-mentorship",
    icon: GraduationCap,
    title: "Youth mentorship and skills",
    goal: "Economic well-being",
    summary:
      "Mentors and practical training that help young people move from learning into work.",
    photo: {
      src: "/62ff2501467761660888321.png",
      alt: "A teacher helping a boy with his writing at a school desk",
      focus: "50% 30%",
    },
    secondPhoto: {
      src: "/details-small-2.9022279f877b78140cc4.png",
      alt: "Four students in school uniform, two giving a thumbs up",
    },
    intro: [
      "The step from school to a first job is hard to take alone. It helps to know someone who has done it before, and to have a skill that people will pay for.",
      "We bring young people together with mentors, and pair that guidance with training they can put to use.",
    ],
    expect: [
      {
        title: "A mentor to turn to",
        text: "Someone experienced to ask, learn from and plan with.",
      },
      {
        title: "Practical training",
        text: "Skills learned by doing, chosen with real work in mind.",
      },
      {
        title: "Help with the next step",
        text: "Guidance on finding work, or on starting something new.",
      },
    ],
  },
  {
    slug: "womens-empowerment",
    icon: HandHeart,
    title: "Women's empowerment",
    goal: "Economic well-being",
    summary:
      "Financial literacy, business training and small loans for women starting or growing a business.",
    photo: {
      src: "/Teen Mums Photo 1.jpg",
      alt: "Two young women smiling with their arms around each other",
    },
    secondPhoto: {
      src: "/images/slide-2.jpg",
      alt: "A piggy bank beside a jar of savings",
      focus: "58% 50%",
    },
    intro: [
      "When a woman earns her own income, she has more say in what happens next, for herself and for her children.",
      "This program supports women who want to start a business or grow one they already run, with the knowledge and the money to do it.",
    ],
    expect: [
      {
        title: "Financial literacy",
        text: "Saving, budgeting and keeping track of what comes in and goes out.",
      },
      {
        title: "Business training",
        text: "Planning, pricing and selling, taught in a practical way.",
      },
      {
        title: "Small loans",
        text: "Money to buy stock or tools and get a business moving.",
      },
    ],
  },
  {
    slug: "digital-literacy",
    icon: Laptop,
    title: "Digital literacy training",
    goal: "Economic well-being",
    summary:
      "Essential computer and internet skills for study, work and everyday life.",
    photo: {
      src: "/images/hero.webp",
      alt: "A woman and a young girl looking at a tablet together",
    },
    secondPhoto: {
      src: "/African-children-1.png",
      alt: "A group of children, one laughing at the camera",
      focus: "70% 50%",
    },
    intro: [
      "More and more work, study and services happen on a screen. People who have never had the chance to use one are left out of all three.",
      "Our training starts from the beginning, so no one needs experience to join in.",
    ],
    expect: [
      {
        title: "Computer basics",
        text: "Using a device, typing and working with files.",
      },
      {
        title: "Using the internet",
        text: "Finding information, sending messages and staying safe online.",
      },
      {
        title: "Skills for work",
        text: "The everyday digital tasks that employers ask for.",
      },
    ],
  },
  {
    slug: "community-health",
    icon: HeartPulse,
    title: "Community health education",
    goal: "Social equity",
    summary: "Clear, practical health knowledge that families can use at home.",
    photo: {
      src: "/images/doctor.webp",
      alt: "A patient speaking to a doctor by video on a tablet",
    },
    secondPhoto: {
      src: "/161925420616-min.jpg",
      alt: "A young boy looking out from a doorway",
      focus: "66% 50%",
    },
    intro: [
      "Many common illnesses can be prevented when people know what causes them and what to do early on.",
      "We share that knowledge in communities, in plain language, so that families can protect their own health.",
    ],
    expect: [
      {
        title: "Healthy habits",
        text: "Hygiene, handwashing and safe water in the home.",
      },
      {
        title: "Preventing illness",
        text: "How common diseases spread, and how to stop them.",
      },
      {
        title: "Knowing when to get help",
        text: "The signs that mean it is time to see a health worker.",
      },
    ],
  },
  {
    slug: "clean-water",
    icon: Droplets,
    title: "Clean water",
    goal: "Environmental sustainability",
    summary:
      "Water purification systems in rural areas, looked after by the communities that use them.",
    photo: {
      src: "/6621760575653donations-img-11.jpg",
      alt: "Clean water running from a tap into a cupped hand",
    },
    secondPhoto: {
      src: "/cg-5.jpg",
      alt: "Children sitting together while corn roasts over a fire",
      focus: "60% 50%",
    },
    intro: [
      "Safe water close to home keeps children healthy and gives families back the hours they would spend fetching it.",
      "We install water purification systems in rural areas and teach communities how to look after them, so the water keeps running.",
    ],
    expect: [
      {
        title: "Purification systems",
        text: "Equipment that makes local water safe to drink.",
      },
      {
        title: "Maintenance training",
        text: "Local people learn to run the system and repair it.",
      },
      {
        title: "Water for the long term",
        text: "Systems planned to last, with the community in charge.",
      },
    ],
  },
];
