export type ResumeData = {
  name: string
  title: string
  location?: string
  summary: string
  links: { email: string; phone?: string; github?: string; linkedin?: string; website?: string }
  skills: { category: string; items: string[] }[]
  experience: { company: string; role: string; start: string; end: string; location?: string; bullets: string[] }[]
  projects?: { name: string; period?: string; bullets: string[]; tech?: string[]; link?: string }[]
  education: { school: string; degree: string; start: string; end: string; details?: string[] }[]
  certifications?: { name: string; issuer?: string; year?: string }[]
  publications?: { title: string; venue?: string; year?: string; link?: string }[]
  awards?: { title: string; org?: string; year?: string }[]
  volunteering?: { org: string; role?: string; years?: string; bullets?: string[] }[]
}

export const resume: ResumeData = {
  name: "Manick Sriram Mahesh Kumar",
  title: "Full-Stack Developer",
  location: "Chennai, India",
  summary:
    "Full-stack engineer experienced with Next.js, TypeScript, Tailwind CSS, Node.js and MongoDB. Passionate about performance, clean UI, and shipping reliable features.",
  links: {
    email: "manicksriram25@gmail.com",
    phone: "+91 98845 31720",
    github: "",    // <— add
    linkedin: "",  // <— add
    website: ""    // <— add
  },
  skills: [
    { category: "Languages", items: ["JavaScript", "TypeScript", "Python", "C/C++", "Java"] },
    { category: "Frontend", items: ["Next.js", "React", "Tailwind CSS", "Redux"] },
    { category: "Backend", items: ["Node.js", "Express", "REST APIs"] },
    { category: "Databases", items: ["MongoDB"] },
    { category: "Tooling", items: ["Git", "Android Studio", "CI/CD", "Version Control Systems"] },
  ],
  experience: [
    {
      company: "Gallabox",
      role: "Software Engineer (Full-Stack Developer)",
      start: "May 2023",
      end: "Present",
      location: "Chennai, India",
      bullets: [
        "Develop and maintain scalable web applications using Next.js, TypeScript, Tailwind CSS, Node.js, Redux, and MongoDB.",
        "Collaborate with designers and product managers to translate business requirements into technical solutions.",
        "Implement unit and integration tests to ensure code quality and stability.",
        "Improve application performance and UX through code optimization and feature implementation.",
        "Built a WhatsApp template module from scratch and reduced load time via code-splitting and a more efficient component hierarchy.",
        "Shipped a user-friendly template creation/selection system for sending template messages.",
        "Leveraged Context API in the broadcast module; it has run without failures since launch.",
        "Built a high-performing marketing site with Next.js + Tailwind, achieving 90%+ web performance score.",
      ],
    },
    {
      company: "Exposys Data Labs",
      role: "App Development Intern",
      start: "Oct 2021",
      end: "Nov 2021",
      location: "Bangalore, India",
      bullets: [
        "Implemented mobile app features with Java + Firebase in Android Studio.",
        "Worked across cloud-side development and UI, integrating backend services with a clean UX.",
        "Engineered a versatile notification system with multiple notification types similar to WhatsApp’s templates.",
        "Implemented real-time chat features to ensure seamless communication and data sync.",
        "Collaborated with a 3-member team to deliver features on time.",
      ],
    },
  ],
  projects: [
    {
      name: "Paddy Leaf Disease Classification (CNN + ResNet-50)",
      period: "Mar 2023",
      bullets: [
        "Built a web app to classify paddy leaf diseases with deep learning to help farmers and field workers.",
        "Achieved >90% accuracy; delivered easy upload and instant prediction UX.",
        "Provided disease-specific recommendations (fertilizers, soil management).",
        "Designed for secure, scalable deployment for real-time predictions.",
      ],
      tech: ["Python", "ResNet-50", "CNN", "Django", "Kaggle Dataset"],
      link: "",
    },
    {
      name: "Real-Time Communication System Powered by AI (IBM Cloud)",
      period: "Dec 2022 – Feb 2023",
      bullets: [
        "Developed an AI-assisted communication system for specially-abled users using speech recognition and NLP.",
        "Improved communication efficiency by ~50% and user interaction by ~40%.",
        "Increased accessibility and satisfaction by ~30% using IBM Cloud ML and analytics.",
      ],
      tech: ["Speech Recognition", "NLP", "IBM Cloud", "Assistive Tech"],
      link: "",
    },
  ],
  education: [
    {
      school: "SRM Easwari Engineering College, Chennai, India",
      degree: "B.E. in Computer Science and Engineering (CGPA: 9.07/10)",
      start: "Aug 2019",
      end: "Apr 2023",
      details: [],
    },
  ],
  certifications: [
    { name: "PayPal Student Engagement Program on Data Analytics", issuer: "PayPal", year: "2023" },
    { name: "Java Training", issuer: "IIT Bombay", year: "2021" },
    { name: "Web Development Course", issuer: "Internshala", year: "2020" },
    { name: "C Training", issuer: "IIT Bombay", year: "2020" },
    { name: "Python Training", issuer: "IIT Bombay", year: "2019" },
  ],
  publications: [
    {
      title: "Paddy Leaves Disease Categorization Using ResNet in CNN",
      venue: "International Conference on Innovative Computing & Communication (ICICC) / SSRN Elsevier",
      year: "2022–2023",
      link: "",
    },
  ],
  awards: [
    { title: "Project recognition: Real-Time Communication System Powered by AI", org: "ICT Academy", year: "2023" },
    { title: "Rajya Puraskar – Scouts and Guides (Leader)", org: "", year: "2016–2017" },
  ],
  volunteering: [
    {
      org: "NSS (National Service Scheme), SRM Easwari Engineering College",
      years: "2019–2023",
      bullets: [
        "Environmental initiatives, community organizing, urban projects, health awareness, adventure programs",
      ],
    },
  ],
}
