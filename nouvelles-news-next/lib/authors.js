// Author/team data model. Add real team members here as Prince confirms
// names, roles, photos and bios. Do not invent people.
export const AUTHORS = [
  {
    slug: "editor",
    name: "Prince Mmaka",
    role: "Founder & Editor",
    photo: "/authors/prince-mmaka.svg",
    topics: ["Politics", "Business", "Technology", "Health", "Digital Skills"],
    bio: [
      "Prince Mmaka is the founder and editor of Nouvelles News, an independent Nigerian digital news platform based in Port Harcourt, Nigeria. He leads the site's editorial direction, original explainers and publishing standards.",
      "His coverage focuses on Nigerian politics, business, technology, health and digital skills — especially practical stories that help readers act: deadlines, money, safety, jobs and skills for 2027.",
      "Nouvelles News publishes original explainers by named authors and clearly credited summaries that link to original publishers. Corrections are handled openly through the Corrections page.",
    ],
    links: [
      { label: "Website", url: "https://nouvelles-news.com" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/prince-mmaka" },
      { label: "X", url: "https://x.com/Nouvellesnex" },
      { label: "YouTube", url: "https://www.youtube.com/@NouvellesNewsNG" },
    ],
  },
  {
    slug: "obarijima-gedion",
    name: "Obarijima Gedion",
    role: "Research",
    photo: "/authors/obarijima-gedion.svg",
    topics: ["Research", "Politics", "Business", "Health", "Technology"],
    bio: [
      "Obarijima Gedion works in research at Nouvelles News, supporting stories on politics and business with background checks, context and source gathering.",
    ],
    links: [],
  },
  {
    slug: "juliet-christopher",
    name: "Juliet Christopher",
    role: "Journalist",
    photo: "/authors/juliet-christopher.svg",
    topics: ["Journalism", "Politics", "Lifestyle", "Health", "Technology"],
    bio: [
      "Juliet Christopher is a journalist at Nouvelles News, covering politics and lifestyle stories for Nigerian readers.",
    ],
    links: [],
  },
  {
    slug: "faith-amachukwu",
    name: "Faith Amachukwu",
    role: "Content Writer",
    photo: "/authors/faith-amachukwu.svg",
    topics: ["Content Writing", "Entertainment", "Lifestyle", "Health", "Technology"],
    bio: [
      "Faith Amachukwu is a content writer at Nouvelles News, writing entertainment and lifestyle content for Nigerian readers.",
    ],
    links: [],
  },
];

export const getAuthor = (slug) => AUTHORS.find((a) => a.slug === slug) || null;
