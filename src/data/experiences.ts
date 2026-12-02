interface ExperienceLink {
    url: string;
    title: string;
}

interface Experience {
    id: string;
    title: string;
    company: string;
    period: string;
    techStacks: string[];
    summary: string;
    achievements: string[];
    links?: ExperienceLink[];
}

export const experiences: Experience[] = [
    {
        id: "agromakmur",
        title: "Web Developer (Freelance)",
        company: "Agro Makmur",
        period: "Jul 2025 – Jan 2026",
        techStacks: ["Laravel", "MySQL", "Bootstrap", "JavaScript", "jQuery"],
        summary:
            "Modernized legacy business systems with modern Laravel architecture, improving data accuracy and operational workflows.",
        achievements: [
            "Replaced a legacy system with a Laravel application and migrated 9,800+ records (10 users, 2 warehouses).",
            "Built grouped AR/AP tracking for customers and suppliers and automated reports with user and warehouse filtering.",
            "Improved pricing accuracy by including labor and shipping costs in goods-receipt COGS.",
        ],
    },
    {
        id: "vodea",
        title: "Software Engineer (Backend)",
        company: "Vodea Dwi Karsa",
        period: "Jul 2021 – Sep 2024",
        techStacks: [
            "Laravel",
            "Nest.js",
            "JavaScript",
            "MySQL",
            "PostgreSQL",
            "REST API",
            "API Development",
            "API Integration",
            "Google API",
            "Payment Integration",
            "Email & Whatsapp Notification",
        ],
        summary:
            "Led end-to-end backend development across diverse projects, enabling team to scale operations and increase client capacity.",
        achievements: [
            "Delivered 22 projects in teams of 4-5, from company profile websites to API-driven applications (Laravel, NestJS).",
            "Owned the backend on 10 projects, from API design and databases to Ubuntu (LAMP) deployment on DigitalOcean.",
            "Integrated 9 third-party APIs, incl. Google, Xendit, MokaPOS, and Sepulsa, for payments, POS, and IMEI validation.",
            "Contributed to a live React application and represented the team in client meetings when the PM was unavailable.",
        ],
    },
    {
        id: "cahayaprima",
        title: "Web Developer (Freelance)",
        company: "Cahaya Prima Lestari",
        period: "Sep 2020 – Mar 2021",
        techStacks: [
            "Laravel",
            "MySQL",
            "HTML / CSS",
            "JavaScript",
            "jQuery",
            "Bootstrap",
        ],
        summary:
            "Built complete business system replacement improving reliability, accuracy, and profitability for manufacturing operations.",
        achievements: [
            "Rebuilt the client's internal system in Laravel and migrated 15,000+ records for 13 users across 5 warehouses.",
            "Added stock cards, approval workflow, and FIFO reports to fix stock discrepancies and improve COGS accuracy.",
        ],
    },
];

export const freelances: Experience[] = [
    {
        id: "fiverr",
        title: "Part-Time Freelancer",
        company: "Fiverr & Upwork",
        period: "2017 – Present",
        techStacks: [
            "Laravel",
            "MySQL",
            "JavaScript",
            "Google API",
            "Document Formatting",
            "Markdown Conversion",
            "OCR Correction",
        ],
        summary:
            "Delivered 20+ successful projects with consistent 5-star ratings, specializing in Laravel solutions and business system optimization.",
        achievements: [
            "Developed custom Laravel applications and full-stack web solutions",
            "Executed smooth data migrations and system upgrades",
            "Built practical business solutions: stock tracking, approval workflows, FIFO reporting",
            "Maintained 5-star rating across 20+ projects with quick turnaround",
        ],
        links: [
            {
                url: "https://fiverr.com/rakhaadrida",
                title: "Fiverr Profile",
            },
            {
                url: "https://rebrand.ly/upwork-rakha",
                title: "Upwork Profile",
            },
        ],
    },
];
