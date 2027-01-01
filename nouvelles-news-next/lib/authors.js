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
      { label: "YouTube", url: "https://youtube.com/@nouvellesnewsng" },
    ],
  },
];

export const getAuthor = (slug) => AUTHORS.find((a) => a.slug === slug) || null;
