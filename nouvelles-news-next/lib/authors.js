const NAME = "Prince A. Mmaka";

export const AUTHORS = [
  {
    slug: "editor",

    name: NAME,

    role: "Founder & Editor of Nouvelles News | Digital Entrepreneur | Full-Stack Developer",

    photo: "/author.jpg",

    bio: [
      `${NAME} is the founder and editor of Nouvelles News, an independent Nigerian digital news and information platform established in 2025. With a passion for technology, digital media, communication, and innovation, he founded the platform to create a more engaging and accessible way for people to discover information, explore ideas, and stay informed about developments shaping the world.`,

      `As the founder and editor, Prince oversees the platform's editorial direction, content development, and publishing standards. His responsibilities include reviewing articles published under the Nouvelles News byline, maintaining editorial quality, handling corrections, and engaging with reader feedback. His areas of interest include business, technology, economics, politics, lifestyle, healthcare, sports, and other important topics shaping everyday life.`,

      `Nouvelles News was developed under the vision and creative direction of Nouvela Agency, a startup agency focused on building digital solutions, developing innovative online experiences, and exploring opportunities within the digital economy. Through Nouvela Agency, the goal is to use technology and creativity to connect people, empower businesses, support digital communities, and create meaningful opportunities through digital innovation.`,

      `Nouvelles News represents an important part of this vision. Beyond delivering daily news and informative articles, the platform aims to create a dynamic digital publishing community where journalists, professional writers, bloggers, digital publishers, and emerging content creators can contribute their knowledge, share experiences, exchange ideas, and reach wider audiences.`,

      `Our goal is to open doors for talented individuals to develop their writing and publishing skills, build professional visibility, collaborate with other creators, and explore opportunities to earn from their knowledge, creativity, and published contributions.`,

      `Our long-term vision is to establish Nouvelles News as more than a news website: a growing digital media community that encourages informed conversations, supports independent voices, promotes knowledge sharing, and creates opportunities for the next generation of digital publishers.`,

      `Our mission is to inform, connect, inspire, and empower people through accessible information, quality content, digital innovation, and opportunities for creative expression.`
    ],

    topics: [
      "Nigerian News",
      "Business",
      "Technology",
      "Economics",
      "Politics",
      "Healthcare",
      "Lifestyle",
      "Digital Media",
      "Entrepreneurship",
      "Journalism"
    ],

    links: [
      {
        label: "Website",
        url: "https://nouvelles-news.com"
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/prince-mmaka"
      },
      {
        label: "X",
        url: ""
      },
      {
        label: "Instagram",
        url: ""
      }
    ],
  },
];

export const getAuthor = (slug) =>
  AUTHORS.find((a) => a.slug === slug) || null;