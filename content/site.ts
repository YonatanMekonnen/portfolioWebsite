/** All site copy lives here, so content can change without touching components. */

type Links = {
  github: string;
  /** Optional: each link appears on the site only once it is set. */
  email?: string;
  linkedin?: string;
  resume?: string;
};

const links: Links = {
  github: "https://github.com/YonatanMekonnen",
  email: "yonatanmekonnen25@gmail.com",
  linkedin: "https://www.linkedin.com/in/yonatan-mekonnen",
  resume: "/yonatan-mekonnen-resume.pdf",
};

export const site = {
  name: "Yonatan Mekonnen",
  title: "Yonatan Mekonnen, Technical Lead and Developer",
  description:
    "Developer turned technical lead, leading delivery of Safaricom Ethiopia's eKYC platform. React, Next.js, TypeScript and Python.",
  links,

  nav: [
    { label: "Experience", href: "#experience" },
    { label: "Leadership", href: "#leadership" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    headline: { lead: "I started in code.", rest: ["Now I lead", "what ships."] },
    summary:
      "Technical Lead on Safaricom Ethiopia's eKYC platform, from requirements and architecture to release. React, Next.js and TypeScript at the base.",
    signal: { from: "Requirements", to: "Release" },
    facts: [
      { value: "Now", label: "Technical Lead, Safaricom Ethiopia" },
      { value: "Since 2018", label: "Working in software" },
      { value: "Base", label: "React, Next.js, TypeScript and Python" },
    ],
  },

  experience: [
    {
      role: "Technical Lead",
      company: "Safaricom Telecommunications Ethiopia",
      period: "Jun 2025 – Present",
      summary:
        "Lead end-to-end technical delivery of the eKYC (electronic Know Your Customer) platform, from requirements and architecture design to deployment and release management.",
    },
    {
      role: "Lead QA",
      company: "Safaricom Telecommunications Ethiopia",
      period: "Mar 2023 – Jun 2025",
      summary:
        "Product owner and developer of a test data management system in React, while leading a QA team and working closely with developers and product owners.",
    },
    {
      role: "Software Tester (Python Developer)",
      company: "QTF",
      period: "Oct 2021 – Apr 2023",
      summary:
        "Wrote and maintained Python automation with Appium and Selenium for clients' websites and mobile apps.",
    },
    {
      role: "Web Developer and Tester",
      company: "Ahadubit Technologies",
      period: "Nov 2018 – Sep 2021",
      summary:
        "Wrote scalable, maintainable React and JavaScript, working with back-end developers to turn designs into code.",
    },
    {
      role: "Intern",
      company: "ETA, Hangzhou, China",
      period: "Nov 2017 – Aug 2018",
      summary: "Maintained the company website and created its content.",
    },
  ],

  leadership: [
    {
      title: "Own the whole path",
      body: "I lead delivery from requirements gathering and architecture design through deployment and release management.",
    },
    {
      title: "Lead across disciplines",
      body: "I oversee developers, QA engineers and business analysts to keep delivery timely and the quality high.",
    },
    {
      title: "Turn goals into systems",
      body: "I translate business goals into technical solutions that meet performance, security and compliance standards.",
    },
    {
      title: "Keep delivery predictable",
      body: "I manage project timelines and mitigate risk, following Agile methods.",
    },
  ],

  skills: [
    { title: "Build", items: ["React", "Next.js", "TypeScript", "JavaScript", "Python"] },
    { title: "Data and tools", items: ["SQL Server", "Git", "Postman", "Jira"] },
    {
      title: "Lead",
      items: ["Architecture", "Requirements", "Release management", "Risk", "Agile"],
    },
  ],

  about: {
    statement:
      "I started out writing React and JavaScript, then Python. Today I lead delivery end to end, working with developers, QA engineers and business analysts to turn business goals into software that ships.",
    credentials: [
      {
        title: "BSc Electrical and Computer Engineering",
        detail: "Addis Ababa Institute of Technology, 2012–2017",
      },
      {
        title: "ISTQB Advanced Level Test Automation Engineer",
        detail: "2022, after Foundation Level in 2021",
      },
      { title: "Languages", detail: "Amharic and English" },
    ],
  },
};
