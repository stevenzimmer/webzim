export const contactEmail = "stevenzimmer40@gmail.com";
export const consultingPath = "/ai-consulting";

type Screenshot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
};

type Section = {
  title: string;
  paragraphs: string[];
  image?: Screenshot;
};

type CaseStudy = {
  slug: string;
  title: string;
  seoTitle?: string;
  category: string;
  summary: string;
  stack: string[];
  image: Screenshot;
  logo?: { src: string; width: number; height: number };
  detailImage?: Screenshot;
  sections: Section[];
  demo?: { href: string; label: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "salted-focaccia",
    title: "Salted Focaccia",
    logo: { src: "/logos/salted-focaccia.svg", width: 2555, height: 771 },
    seoTitle: "Salted Focaccia Custom Ecommerce Website Case Study",
    category: "Local commerce · Rocklin, Placer County",
    summary:
      "I helped a Rocklin bakery launch online ordering with a storefront, menu, and pickup calendar the owner can manage herself.",
    stack: [
      "Next.js",
      "Sanity",
      "Neon Postgres",
      "Drizzle",
      "Stripe",
      "React Email",
      "Resend",
    ],
    image: {
      src: "/work/salted-storefront.webp",
      alt: "Salted Focaccia homepage with the bakery wordmark and a stack of focaccia slices",
      width: 1440,
      height: 770,
      caption:
        "Salted Focaccia’s storefront pairs the bakery’s wordmark with its bread photography.",
    },
    detailImage: {
      src: "/work/salted-menu.webp",
      alt: "Salted Focaccia’s menu with photos of four focaccia varieties, size options, and add-to-bag controls",
      width: 1440,
      height: 990,
      caption:
        "The menu shows bread varieties, size choices, and ordering controls.",
    },
    demo: {
      href: "https://saltedfocaccia.com/",
      label: "Visit Salted Focaccia",
    },
    sections: [
      {
        title: "What changed at launch",
        paragraphs: [
          "Salted Focaccia can take paid pickup orders through its own website. The owner can update the menu and change pickup dates without a code change. When we added December 15 and 24 as holiday pickups, she tested both dates herself before sharing the storefront more widely.",
        ],
      },
      {
        title: "Translate the bakery’s brand into a storefront",
        paragraphs: [
          "Salted Focaccia makes small-batch sourdough focaccia and artisan bread for local pickup in Rocklin. The owner had already established a warm visual identity and a playful voice. I carried that into a browser prototype so we could review navigation, product presentation, and the cart while the design was still easy to change.",
          "We used a shared spreadsheet to track feedback, revisions, and bugs. I used ChatGPT and Codex to plan the build, help implement it, and develop test cases. The owner’s feedback and the bakery’s ordering rules were the checks on their output.",
        ],
      },
      {
        title: "Give the owner control of everyday updates",
        paragraphs: [
          "I embedded Sanity Studio in the Next.js app and added Visual Editing so the owner could preview changes in context before publishing. The owner can update the menu, prices, product photos, recipes, and website copy from Studio. I kept layouts and checkout rules in the application, and optional content collapses cleanly when an editor removes it.",
        ],
        image: {
          src: "/work/salted-sanity-visual-editor.webp",
          alt: "Sanity Presentation with the Salted Focaccia storefront on the left and the selected Rocklin location field on the right",
          width: 1630,
          height: 800,
          caption:
            "Selecting the homepage’s location field highlights the matching text in the storefront preview.",
        },
      },
      {
        title: "Build checkout around the bakery’s pickup schedule",
        paragraphs: [
          "Fridays are open by default, but the owner can publish an extra pickup date or close one in Sanity without a redeploy. Customers choose one pickup date for the whole bag, and the site automatically updates the next order deadline. Orders close two calendar days before pickup at 11:59 p.m. Pacific.",
          "Before sending customers to Stripe, checkout rechecks the latest menu, prices, and cutoff. If a date has closed, customers can choose another one without losing their bag. In a separate sandbox test, I completed Stripe Checkout, verified the payment event, and confirmed the paid order in Postgres.",
        ],
        image: {
          src: "/work/salted-pickup-calendar.webp",
          alt: "December 2026 pickup calendar with Tuesday the 15th selected, Thursday the 24th available, and the December 13 ordering deadline shown",
          width: 1170,
          height: 1734,
          caption:
            "The calendar shows the added holiday pickups and the ordering deadline for the selected date.",
        },
      },
      {
        title: "Automate the follow-up",
        paragraphs: [
          "I built branded order confirmations and pickup-day reminders for confirmed orders, including orders on extra pickup dates, using React Email and Resend. A separate special-order form saves requests for the bakery to review and quote before payment, so requests outside the standard pickup schedule reach the owner with the details needed to follow up.",
        ],
      },
      {
        title: "Prepare the site for local discovery",
        paragraphs: [
          "I prepared page titles, descriptions, canonical URLs, and sitemap rules for the production domain. The site’s copy makes the Rocklin pickup location clear for customers in Roseville, Lincoln, and elsewhere in Placer County. I also added product and recipe structured data for eligible published content.",
        ],
      },
    ],
  },
  {
    slug: "ttb-label-verification",
    title: "TTB Alcohol Label Verification",
    category: "AI-assisted review · Prototype",
    summary:
      "A hosted prototype that uses OpenAI to compare alcohol label images with application data and flag fields for human review.",
    stack: ["Next.js", "TypeScript", "OpenAI Responses API"],
    image: {
      src: "/work/ttb-workspace.webp",
      alt: "TTB prototype workspace showing the upload, application import, and comparison steps before any files are added",
      width: 1240,
      height: 840,
      caption: "Initial workspace in the hosted prototype.",
    },
    demo: {
      href: "https://ttb.webdevzim.com/",
      label: "Open the hosted prototype",
    },
    sections: [
      {
        title: "Start with how a reviewer works",
        paragraphs: [
          "I designed the review around three steps: upload a batch of JPEG or PNG label images, import matching CSV or JSON application records, and compare the results. Each step shows the reviewer what the app needs before they can move on.",
        ],
      },
      {
        title: "Make uncertain results visible",
        paragraphs: [
          "A server route sends the image and application values to the OpenAI Responses API and validates the structured response. The interface puts submitted and extracted values side by side and marks fields as a match, mismatch, or needing review.",
          "I used a review state for ambiguous evidence, such as differences in formatting or units. Required-field checks account for the beverage and import context, and the government warning gets stricter handling. Reviewers decide whether to accept or reject each label and provide a reason for rejection.",
        ],
      },
      {
        title: "Deliver the full review path",
        paragraphs: [
          "I kept review decisions in the browser session and deployed the demo so reviewers could try the full workflow from file upload through a decision.",
          "I documented what an operational version would need next: authenticated access, protected persistence, and a curated evaluation set to measure extraction accuracy and review behavior.",
        ],
      },
    ],
  },
  {
    slug: "benji-bakes",
    title: "Benji Bakes",
    category: "Local commerce · Rocklin & Roseville, CA",
    summary:
      "I worked directly with the owner of a small-batch cookie bakery to launch its website and build an online ordering system around local pickup.",
    stack: ["Next.js", "Stripe", "Nodemailer", "Zustand"],
    logo: { src: "/logos/benji-bakes.png", width: 1448, height: 805 },
    image: {
      src: "/work/benji-bakes-storefront.webp",
      alt: "Benji Bakes homepage with the bakery’s blue wordmark, a brown butter chocolate chip cookie, and ordering options",
      width: 1440,
      height: 960,
      caption:
        "The storefront introduces the bakery, its seasonal menu, and local pickup.",
    },
    detailImage: {
      src: "/work/benji-bakes-menu.webp",
      alt: "Benji Bakes menu showing brown butter chocolate chip and red velvet cookies with six- and twelve-cookie box options",
      width: 1440,
      height: 960,
      caption:
        "The menu shows each flavor’s box sizes, prices, and quantity controls.",
    },
    demo: { href: "https://www.benjibakes.com/", label: "Visit Benji Bakes" },
    sections: [
      {
        title: "Build around the bakery’s schedule",
        paragraphs: [
          "I worked directly with the owner to get the bakery online. We began with a site that introduced Benji Bakes and showed the menu, then built ordering around how the business baked and fulfilled orders.",
          "The menu changes with the seasons, cookies come in different box sizes, and customers need a pickup date the bakery can accommodate. I built the menu, cart, and pickup calendar around those decisions, including blackout dates for days the bakery couldn’t fulfill orders.",
        ],
      },
      {
        title: "Connect checkout to fulfillment",
        paragraphs: [
          "I integrated Stripe for online payment and built email workflows that put order details and pickup dates together. I also added a separate catering inquiry form. Event orders need room for details like the date, quantity, and packaging, and the owner can follow up with a custom quote.",
        ],
      },
      {
        title: "Keep improving the site after launch",
        paragraphs: [
          "After launch, I updated seasonal offerings, refined mobile ordering, and made the Rocklin and Roseville service area clearer in search. I also added a visible notice that lets customers know when online orders are paused while they’re browsing the menu.",
          "Working directly with the person who would get the order and bake the cookies kept the project grounded in two questions. Could a customer place an order without needing help? Would the owner have what they needed to fulfill it? Those questions guided the work from the first menu page through the updates after launch.",
        ],
      },
    ],
  },
];

export function caseStudyPath(slug: string): string {
  return `/work/${slug}`;
}
