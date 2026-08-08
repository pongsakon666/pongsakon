/**
 * Single source of truth for every piece of portfolio content.
 *
 * Rule for this file: nothing in here is invented. Every line traces back to
 * the résumé or to the original site copy. If a fact isn't known, it is left
 * out rather than filled in.
 */

export type Loc = { en: string; th: string };
export type LocList = { en: string[]; th: string[] };

export const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://pongsakon.dev";

/* ------------------------------------------------------------------ profile */

export const profile = {
    handle: "pongsakon.dev",
    codename: "PONGSAKON_",
    name: { en: "Pongsakon Chunchamfa", th: "พงศกร จันทร์แจ่มฟ้า" } satisfies Loc,
    firstName: { en: "Pongsakon", th: "พงศกร" } satisfies Loc,
    lastName: { en: "Chunchamfa", th: "จันทร์แจ่มฟ้า" } satisfies Loc,
    role: { en: "Mobile & Web Developer", th: "นักพัฒนาโมบายและเว็บ" } satisfies Loc,
    tagline: {
        en: "Mobile and web developer based in Bangkok. Two years developing a production Flutter application, and full-stack web platforms built and deployed as a freelancer.",
        th: "นักพัฒนาโมบายและเว็บ ประจำกรุงเทพฯ มีประสบการณ์พัฒนาแอปพลิเคชัน Flutter ที่ใช้งานจริง 2 ปี และรับพัฒนาแพลตฟอร์มเว็บแบบ Full-Stack ในงานฟรีแลนซ์",
    } satisfies Loc,
    availability: {
        en: "Ready to start work immediately",
        th: "พร้อมเริ่มงาน",
    } satisfies Loc,
    bio: {
        en: "I am an enthusiastic individual who values a vibrant and engaging work environment. I am dedicated, adaptable, and excel in overcoming challenges. With a strong passion for continuous learning and self-improvement, my ultimate aspiration is to advance as a proficient Full Stack Developer.",
        th: "ผมเป็นคนที่กระตือรือร้นและให้ความสำคัญกับสภาพแวดล้อมการทำงานที่มีชีวิตชีวาและน่าดึงดูด มีความมุ่งมั่น ปรับตัวเก่ง และมีความเชี่ยวชาญในการเอาชนะความท้าทาย ด้วยความหลงใหลในการเรียนรู้อย่างต่อเนื่องและการพัฒนาตนเอง ความมุ่งหวังสูงสุดของผมคือการก้าวไปสู่การเป็นนักพัฒนา Full Stack ที่มีความเชี่ยวชาญ",
    } satisfies Loc,
    email: "Pongsakon666.w@gmail.com",
    phone: "063-516-3310",
    phoneHref: "+66635163310",
    location: { en: "Bangkok, Thailand", th: "กรุงเทพฯ, ประเทศไทย" } satisfies Loc,
    timezone: "Asia/Bangkok",
    resume: "/ResumePongsakon.pdf",
    github: "https://github.com/pongsakon666",
} as const;

export const education = [
    {
        degree: {
            en: "Programmer & Application Developer",
            th: "นักเขียนโปรแกรมและนักพัฒนาแอปพลิเคชัน",
        } satisfies Loc,
        place: {
            en: "Phranakhon Rajabhat University (PNRU)",
            th: "มหาวิทยาลัยราชภัฏพระนคร",
        } satisfies Loc,
        note: { en: "GPA 3.32", th: "เกรดเฉลี่ย 3.32" } satisfies Loc,
    },
    {
        degree: {
            en: "Training On Application Development On Smart Phone Program (Mobile Developer)",
            th: "โครงการฝึกอบรมการพัฒนาแอปพลิเคชันบนสมาร์ทโฟน (นักพัฒนาโมบาย)",
        } satisfies Loc,
        place: {
            en: "Bootcamp, Kasem Bundit University",
            th: "บูทแคมป์ มหาวิทยาลัยเกษมบัณฑิต",
        } satisfies Loc,
        note: { en: "May 2022 – Aug 2022", th: "พฤษภาคม 2022 – สิงหาคม 2022" } satisfies Loc,
    },
] as const;

/* --------------------------------------------------------------- experience */

export type ExperienceSection = { title: Loc; items: LocList };

export type Experience = {
    id: string;
    role: Loc;
    company: Loc;
    kind: Loc;
    period: Loc;
    summary: Loc;
    sections: ExperienceSection[];
    stack: string[];
    link?: { href: string; kind: "site" | "playstore" };
};

export const experience: Experience[] = [
    {
        id: "bds",
        role: { en: "Mobile Developer", th: "นักพัฒนาโมบายแอปพลิเคชัน" },
        company: {
            en: "Bangkok Drugstore Company Limited",
            th: "บริษัท บางกอก ดรักสโตร์ จำกัด",
        },
        kind: { en: "Full-time", th: "งานประจำ" },
        period: { en: "2 years of experience", th: "ประสบการณ์ 2 ปี" },
        summary: {
            en: "Front-end development, API integration and state management for a Flutter application published on Google Play.",
            th: "พัฒนา Front-End เชื่อมต่อ API และจัดการ State ของแอปพลิเคชัน Flutter ที่เผยแพร่บน Google Play",
        },
        sections: [
            {
                title: { en: "UX / UI", th: "UX / UI" },
                items: {
                    en: [
                        "Registration / Login / Forgot Password / Authenticator",
                        "Home / Store / Setting / User Profile",
                        "Cart / Payment",
                        "Chat / Map",
                        "Error Handling",
                        "Customization UI",
                    ],
                    th: [
                        "ลงทะเบียน / เข้าสู่ระบบ / ลืมรหัสผ่าน / ตัวยืนยันตัวตน",
                        "หน้าหลัก / ร้านค้า / การตั้งค่า / โปรไฟล์ผู้ใช้",
                        "ตะกร้าสินค้า / การชำระเงิน",
                        "แชท / แผนที่",
                        "การจัดการข้อผิดพลาด",
                        "การปรับแต่ง UI",
                    ],
                },
            },
            {
                title: { en: "API Integration", th: "API Integration" },
                items: {
                    en: [
                        "Connect databases",
                        "Implement authentication",
                        "Payment systems: TrueMoney / Mobile Banking / Credit card / QR Payment",
                        "Query request",
                        "Method GET POST PUT DELETE",
                        "Real-time connect",
                        "DeepLink in-app and out-app",
                        "Notification",
                    ],
                    th: [
                        "เชื่อมต่อฐานข้อมูล",
                        "การตรวจสอบสิทธิ์ (Authentication)",
                        "การจัดการระบบชำระเงิน: TrueMoney / โมบายแบงก์กิ้ง / บัตรเครดิต / ชำระผ่าน QR",
                        "การส่งคำขอข้อมูล (Query Request)",
                        "Method GET POST PUT DELETE",
                        "การเชื่อมต่อแบบเรียลไทม์",
                        "DeepLink ทั้งภายในและภายนอกแอป",
                        "การแจ้งเตือน (Notification)",
                    ],
                },
            },
            {
                title: { en: "State Management", th: "State Management" },
                items: {
                    en: [
                        "API integration and state management",
                        "State transitions and status handling",
                        "UI responsiveness and functionality",
                        "Navigation and action handling",
                        "Error and exception management",
                        "Data persistence and state sharing",
                        "Optimization and real-time updates",
                        "Form and input management",
                        "GetX / BLoC / Cubit / Provider",
                    ],
                    th: [
                        "การรวม API และการจัดการสถานะ",
                        "การเปลี่ยนสถานะและการจัดการสถานะ",
                        "การตอบสนองและฟังก์ชันการทำงานของ UI",
                        "การนำทางและการจัดการการดำเนินการ",
                        "การจัดการข้อผิดพลาดและข้อยกเว้น",
                        "การเก็บรักษาข้อมูลและการแชร์สถานะ",
                        "การเพิ่มประสิทธิภาพและการอัปเดตแบบเรียลไทม์",
                        "การจัดการฟอร์มและอินพุต",
                        "GetX / BLoC / Cubit / Provider",
                    ],
                },
            },
        ],
        stack: ["Flutter", "Dart", "GetX", "BLoC", "Cubit", "Provider", "REST API"],
        link: {
            href: "https://play.google.com/store/apps/details?id=com.bds.mobile&hl=th",
            kind: "playstore",
        },
    },
    {
        id: "easytopup",
        role: { en: "Full-Stack Developer", th: "นักพัฒนา Full-Stack" },
        company: { en: "EasyTopupGame", th: "EasyTopupGame" },
        kind: { en: "Freelance", th: "รับจ้างอิสระ / Freelance" },
        period: { en: "Project-based", th: "งานตามโปรเจกต์" },
        summary: {
            en: "Game top-up and premium application rental platform, built and deployed end to end.",
            th: "แพลตฟอร์มเติมเกมและเช่าแอปพลิเคชันพรีเมียม พัฒนาและนำขึ้นใช้งานจริงทั้งระบบ",
        },
        sections: [
            {
                title: { en: "UI/UX & Architecture", th: "UI/UX และสถาปัตยกรรมระบบ" },
                items: {
                    en: [
                        "Design and develop UI/UX for the entire website, ensuring ease of use and responsive design for both desktop and mobile",
                        "Design the system architecture for the game top-up and premium app rental platform",
                        "Design and structure the database schema for users, transactions, top-ups and usage history",
                    ],
                    th: [
                        "ออกแบบและพัฒนา UI/UX ของเว็บไซต์ทั้งหมด ให้ใช้งานง่ายและรองรับการใช้งานทั้ง Desktop และ Mobile",
                        "ออกแบบ System Architecture ของแพลตฟอร์มสำหรับระบบเติมเกมและเช่าแอปพรีเมียม",
                        "ออกแบบและวางโครงสร้าง Database Schema สำหรับระบบผู้ใช้ ธุรกรรม การเติมเงิน และประวัติการใช้งาน",
                    ],
                },
            },
            {
                title: { en: "Core Systems", th: "ระบบหลัก" },
                items: {
                    en: [
                        "Authentication system (login / register / user account management)",
                        "User dashboard for managing user data and transaction history",
                        "Internal wallet / credit system for keeping track of credit points",
                        "Game top-up system allowing users to utilise credits for game services",
                        "Premium application rental platform for premium app access",
                        "Payment integration for topping up the system",
                        "Transaction management system for storing and auditing transaction history",
                        "Order processing flow for managing orders and game top-up tasks",
                        "Admin management panel for managing users, game items and transactions",
                    ],
                    th: [
                        "พัฒนาระบบ Authentication (Login / Register / User Account Management)",
                        "พัฒนาระบบ User Dashboard สำหรับจัดการข้อมูลผู้ใช้งานและประวัติการทำรายการ",
                        "สร้างระบบ Wallet / Credit System สำหรับเก็บแต้มเครดิตในระบบ",
                        "พัฒนาระบบ Game Top-up System ให้ผู้ใช้สามารถใช้เครดิตเพื่อเติมเกมได้",
                        "พัฒนาระบบ Premium Application Rental สำหรับเช่าใช้งานแอปพลิเคชันพรีเมียม",
                        "ออกแบบและพัฒนาระบบ Payment Integration สำหรับการเติมเงินเข้าสู่ระบบ",
                        "พัฒนาระบบ Transaction Management สำหรับจัดเก็บและตรวจสอบประวัติธุรกรรม",
                        "พัฒนาระบบ Order Processing Flow สำหรับจัดการคำสั่งซื้อและการเติมเกม",
                        "พัฒนาระบบ Admin Management Panel สำหรับจัดการผู้ใช้ รายการเกม และธุรกรรม",
                    ],
                },
            },
            {
                title: { en: "Security & Quality", th: "ความปลอดภัยและคุณภาพระบบ" },
                items: {
                    en: [
                        "API integration with related game top-up services and systems",
                        "Security layer to prevent unauthorised data access",
                        "Validation and error handling systems to enhance system stability",
                        "Performance optimisation for fast loading and concurrent user support",
                        "System testing, debugging and bug fixing for correct system functionality",
                    ],
                    th: [
                        "จัดการ API Integration กับบริการหรือระบบที่เกี่ยวข้องกับการเติมเกม",
                        "พัฒนา Security Layer สำหรับป้องกันการเข้าถึงข้อมูลโดยไม่ได้รับอนุญาต",
                        "พัฒนาระบบ Validation และ Error Handling เพื่อเพิ่มความเสถียรของระบบ",
                        "ปรับปรุง Performance Optimization ของเว็บไซต์เพื่อให้โหลดเร็วและรองรับผู้ใช้หลายคน",
                        "ทดสอบระบบ Debugging และ Bug Fixing เพื่อให้ระบบทำงานได้อย่างถูกต้อง",
                    ],
                },
            },
            {
                title: { en: "Deployment & Maintenance", th: "การนำขึ้นใช้งานและดูแลระบบ" },
                items: {
                    en: [
                        "Deployment and server configuration for production use",
                        "Domain configuration and production environment setup",
                        "Maintenance and system updates after deployment",
                    ],
                    th: [
                        "จัดการ Deployment และ Server Configuration สำหรับการใช้งานจริง",
                        "จัดการ Domain Configuration และ Production Environment Setup",
                        "ดูแล Maintenance และการอัปเดตระบบหลัง Deployment",
                    ],
                },
            },
        ],
        stack: ["Next.js", "Supabase", "Vercel"],
        link: { href: "https://easytopupgame.vercel.app/", kind: "site" },
    },
    {
        id: "websellweb",
        role: { en: "Full-Stack Developer", th: "นักพัฒนา Full-Stack" },
        company: { en: "WebSellWeb", th: "WebSellWeb" },
        kind: { en: "Freelance", th: "รับจ้างอิสระ / Freelance" },
        period: { en: "Project-based", th: "งานตามโปรเจกต์" },
        summary: {
            en: "Marketplace platform for selling website templates, including payment and digital product delivery.",
            th: "แพลตฟอร์ม Marketplace สำหรับจำหน่ายเทมเพลตเว็บไซต์ พร้อมระบบชำระเงินและการส่งมอบสินค้าดิจิทัล",
        },
        sections: [
            {
                title: { en: "Storefront & Products", th: "หน้าร้านและระบบสินค้า" },
                items: {
                    en: [
                        "Design and develop UI/UX for the template marketplace platform",
                        "Template listing system",
                        "Template detail page showcasing features and live demos",
                        "Product management system for template management",
                        "Product categorisation and search system for easy discovery",
                    ],
                    th: [
                        "ออกแบบและพัฒนา UI/UX ของแพลตฟอร์ม Marketplace สำหรับการจำหน่าย Website Templates",
                        "พัฒนาระบบแสดงรายการสินค้า (Template Listing System)",
                        "พัฒนาระบบ Template Detail Page สำหรับแสดงรายละเอียด ฟีเจอร์ และตัวอย่างการใช้งาน",
                        "ออกแบบและพัฒนา Product Management System สำหรับจัดการรายการเทมเพลต",
                        "พัฒนาระบบ Product Categorization และ Search System เพื่อช่วยให้ผู้ใช้ค้นหา Template ได้ง่าย",
                    ],
                },
            },
            {
                title: { en: "Accounts & Orders", th: "บัญชีผู้ใช้และคำสั่งซื้อ" },
                items: {
                    en: [
                        "User authentication (login / register)",
                        "User dashboard for account management and purchase history",
                        "Shopping cart and order management system",
                        "Payment integration for template purchases",
                        "Digital product delivery for instant template downloads after payment",
                        "Admin management system for products and orders",
                    ],
                    th: [
                        "พัฒนาระบบ User Authentication (Login / Register)",
                        "พัฒนาระบบ User Dashboard สำหรับจัดการบัญชีผู้ใช้และประวัติการสั่งซื้อ",
                        "พัฒนาระบบ Shopping Cart และ Order Management",
                        "พัฒนาระบบ Payment Integration สำหรับการซื้อ Template",
                        "พัฒนาระบบ Digital Product Delivery สำหรับให้ผู้ใช้ดาวน์โหลด Template หลังจากชำระเงิน",
                        "พัฒนา Admin Management System สำหรับจัดการสินค้าและคำสั่งซื้อ",
                    ],
                },
            },
            {
                title: { en: "Data & Quality", th: "ข้อมูลและคุณภาพระบบ" },
                items: {
                    en: [
                        "Design and manage the database structure for products, users and orders",
                        "Performance optimisation for efficiency and speed",
                        "Error handling and validation system for stability",
                        "System testing, debugging and bug fixing",
                    ],
                    th: [
                        "ออกแบบและจัดการ Database Structure สำหรับข้อมูลสินค้า ผู้ใช้ และคำสั่งซื้อ",
                        "ปรับปรุง Performance Optimization เพื่อให้เว็บไซต์โหลดเร็วและใช้งานได้อย่างมีประสิทธิภาพ",
                        "พัฒนา Error Handling และ Validation System เพื่อเพิ่มความเสถียรของระบบ",
                        "ทดสอบระบบ Debugging และ Bug Fixing ก่อนนำขึ้นใช้งานจริง",
                    ],
                },
            },
            {
                title: { en: "Deployment", th: "การนำขึ้นใช้งาน" },
                items: {
                    en: [
                        "Deployment and production environment setup",
                        "Domain configuration and hosting environment",
                    ],
                    th: [
                        "จัดการ Deployment และ Production Environment Setup",
                        "ตั้งค่า Domain Configuration และ Hosting Environment",
                    ],
                },
            },
        ],
        stack: ["Next.js", "Firebase", "Vercel"],
        link: { href: "https://websellweb.vercel.app/", kind: "site" },
    },
    {
        id: "oligio",
        role: { en: "Web Application Developer", th: "นักพัฒนาเว็บแอปพลิเคชัน" },
        company: { en: "Oligio Campaign", th: "Oligio Campaign" },
        kind: { en: "Freelance", th: "รับจ้างอิสระ / Freelance" },
        period: { en: "Project-based", th: "งานตามโปรเจกต์" },
        summary: {
            en: "Mobile-responsive quiz web application for a brand campaign, with scoring and multi-channel routing.",
            th: "เว็บแอปพลิเคชันแบบทดสอบสำหรับแคมเปญแบรนด์ รองรับมือถือ พร้อมระบบคำนวณคะแนนและการเชื่อมต่อหลายช่องทาง",
        },
        sections: [
            {
                title: { en: "Responsibilities", th: "หน้าที่และความรับผิดชอบ" },
                items: {
                    en: [
                        "Design and develop mobile-responsive UI for the quiz system",
                        "Manage question display and lead flow from test start to results",
                        "Implement scoring algorithms and result processing",
                        "Multi-channel routing to LINE and Instagram based on campaign",
                        "User source tracking for analytical insights",
                    ],
                    th: [
                        "ออกแบบและพัฒนา UI สำหรับระบบ Quiz ให้เป็น Mobile Responsive",
                        "จัดการการแสดงผลและ Flow ตั้งแต่เริ่มทำแบบทดสอบจนถึงการแสดงผลลัพธ์",
                        "พัฒนาระบบคำนวณคะแนนและประมวลผลคำตอบ",
                        "เชื่อมโยงเส้นทางการใช้งาน (Routing) ไปยัง LINE และ Instagram ตามแคมเปญ",
                        "จัดเก็บข้อมูลแหล่งที่มาของผู้ใช้งาน (Tracking Source) เพื่อใช้วิเคราะห์",
                    ],
                },
            },
            {
                title: { en: "Tech Stack & Deployment", th: "Tech Stack และ Deployment" },
                items: {
                    en: [
                        "Framework: Next.js",
                        "Backend / service: Firebase",
                        "Hosting: Vercel with custom domain configuration and self-deployment",
                    ],
                    th: [
                        "Framework: Next.js",
                        "Backend / Service: Firebase",
                        "Hosting: Vercel พร้อมติดตั้ง Domain และตั้งค่า Deployment ด้วยตนเอง",
                    ],
                },
            },
        ],
        stack: ["Next.js", "Firebase", "Vercel"],
        link: { href: "https://quizgameoligio.web.app/", kind: "site" },
    },
];

export const experienceById = (id: string) => experience.find((item) => item.id === id);

/* ----------------------------------------------------------------- projects */

export type Project = {
    slug: string;
    name: string;
    year: string;
    title: Loc;
    summary: Loc;
    image?: string;
    tags: string[];
    demo?: { href: string; kind: "site" | "playstore" };
    /** Detail pages reuse the scope of work recorded on the experience entry. */
    experienceId: string;
};

export const projects: Project[] = [
    {
        slug: "easytopupgame",
        name: "EasyTopupGame",
        year: "Project-based",
        title: {
            en: "Game Service Platform",
            th: "แพลตฟอร์มบริการเติมเกมและแอปพรีเมียม",
        },
        summary: {
            en: "A full-featured game top-up and premium app rental platform with wallet system, payment integration, and administrative dashboard.",
            th: "แพลตฟอร์มให้บริการเติมเงินเกมและเช่าแอปพลิเคชันพรีเมียมแบบครบวงจร พร้อมระบบวอลเล็ต ระบบชำระเงิน และแดชบอร์ดดูแลระบบ",
        },
        image: "/projects/gametopup.png",
        tags: ["Next.js", "Supabase", "Vercel"],
        demo: { href: "https://easytopupgame.vercel.app/", kind: "site" },
        experienceId: "easytopup",
    },
    {
        slug: "websellweb",
        name: "WebSellWeb",
        year: "Project-based",
        title: {
            en: "Template Marketplace",
            th: "แพลตฟอร์มจำหน่าย Website Template",
        },
        summary: {
            en: "A marketplace platform for selling website templates, featuring product listings, secure payments, and instant digital delivery.",
            th: "แพลตฟอร์ม Marketplace สำหรับจำหน่ายเทมเพลตเว็บไซต์สำเร็จรูป พร้อมระบบชำระเงินและระบบดาวน์โหลดสินค้าดิจิทัล",
        },
        image: "/projects/websellseb.png",
        tags: ["Next.js", "Firebase", "Vercel"],
        demo: { href: "https://websellweb.vercel.app/", kind: "site" },
        experienceId: "websellweb",
    },
    {
        slug: "oligio-quiz",
        name: "Oligio Quiz",
        year: "Project-based",
        title: {
            en: "Web Application Quiz – Oligio Campaign",
            th: "Web Application Quiz – Oligio Campaign",
        },
        summary: {
            en: "A high-performance quiz system for the Oligio brand, featuring mobile-responsive design, real-time results processing, and social media integration.",
            th: "ระบบแบบทดสอบประสิทธิภาพสูงสำหรับแบรนด์ Oligio มาพร้อมดีไซน์ที่รองรับมือถือ การประมวลผลผลลัพธ์แบบเรียลไทม์ และการเชื่อมต่อกับโซเชียลมีเดีย",
        },
        image: "/projects/exp_quiz_title.png",
        tags: ["Next.js", "Firebase", "Vercel"],
        demo: { href: "https://quizgameoligio.web.app/", kind: "site" },
        experienceId: "oligio",
    },
    {
        slug: "bds-mobile",
        name: "BDS Mobile",
        year: "2 years",
        title: {
            en: "Mobile Application — Bangkok Drugstore",
            th: "แอปพลิเคชันมือถือ — Bangkok Drugstore",
        },
        summary: {
            en: "Flutter application published on Google Play, covering storefront, cart, payment, chat and map features.",
            th: "แอปพลิเคชัน Flutter ที่เผยแพร่บน Google Play ครอบคลุมหน้าร้าน ตะกร้าสินค้า การชำระเงิน แชท และแผนที่",
        },
        tags: ["Flutter", "Dart", "GetX", "BLoC", "REST API"],
        demo: {
            href: "https://play.google.com/store/apps/details?id=com.bds.mobile&hl=th",
            kind: "playstore",
        },
        experienceId: "bds",
    },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

/* ------------------------------------------------------------------- skills */

export type SkillLevel = "core" | "strong" | "working";

export type SkillGroup = {
    id: string;
    title: Loc;
    skills: { name: string; level: SkillLevel }[];
};

export const skillGroups: SkillGroup[] = [
    {
        id: "mobile",
        title: { en: "Mobile Development", th: "พัฒนาโมบายแอปพลิเคชัน" },
        skills: [
            { name: "Flutter", level: "core" },
            { name: "Dart", level: "core" },
            { name: "GetX", level: "strong" },
            { name: "BLoC", level: "strong" },
            { name: "Cubit", level: "strong" },
            { name: "Provider", level: "strong" },
            { name: "Kotlin", level: "working" },
            { name: "Java", level: "working" },
            { name: "Swift", level: "working" },
        ],
    },
    {
        id: "web",
        title: { en: "Web & Full-Stack Development", th: "พัฒนาเว็บและฟูลสแต็ค" },
        skills: [
            { name: "HTML", level: "core" },
            { name: "CSS", level: "core" },
            { name: "JavaScript", level: "strong" },
            { name: "TypeScript", level: "strong" },
            { name: "SQL", level: "strong" },
            { name: "Python", level: "working" },
            { name: "PHP", level: "working" },
            { name: "C++", level: "working" },
            { name: "C#", level: "working" },
        ],
    },
    {
        id: "frameworks",
        title: { en: "Frameworks & Services", th: "เฟรมเวิร์กและเซอร์วิส" },
        skills: [
            { name: "React", level: "strong" },
            { name: "Next.js", level: "strong" },
            { name: "Vue.js", level: "strong" },
            { name: "Nuxt.js", level: "strong" },
            { name: "Tailwind CSS", level: "strong" },
            { name: "Firebase", level: "strong" },
            { name: "Supabase", level: "strong" },
        ],
    },
    {
        id: "design",
        title: { en: "Design & Creatives", th: "การออกแบบและสร้างสรรค์" },
        skills: [
            { name: "Figma", level: "strong" },
            { name: "Adobe XD", level: "strong" },
            { name: "Adobe Photoshop", level: "strong" },
            { name: "Adobe Illustrator", level: "strong" },
            { name: "Adobe After Effects", level: "strong" },
            { name: "Adobe Premiere Pro", level: "strong" },
            { name: "Canva", level: "strong" },
        ],
    },
];

export const toolbelt: { title: Loc; items: string[] }[] = [
    { title: { en: "Version Control", th: "ควบคุมเวอร์ชัน" }, items: ["Git", "GitHub", "GitLab"] },
    { title: { en: "Code Editor", th: "เอดิเตอร์" }, items: ["Visual Studio Code", "Vim"] },
    { title: { en: "API Testing", th: "ทดสอบ API" }, items: ["Postman", "Thunder Client"] },
    {
        title: { en: "Database Tools", th: "เครื่องมือฐานข้อมูล" },
        items: [
            "DBeaver",
            "phpMyAdmin",
            "MongoDB Compass",
            "Firebase Console",
            "Supabase",
            "Google Cloud",
        ],
    },
    {
        title: { en: "Dev Collaboration", th: "การทำงานร่วมกัน" },
        items: ["Notion", "Trello", "ClickUp", "Slack", "Discord"],
    },
    { title: { en: "Deployment", th: "การนำขึ้นใช้งาน" }, items: ["Vercel", "AWS"] },
    { title: { en: "Package Manager", th: "แพ็กเกจแมเนเจอร์" }, items: ["npm", "Node.js"] },
    { title: { en: "Container", th: "คอนเทนเนอร์" }, items: ["Docker"] },
];

export const aiPractice = {
    title: { en: "AI-Augmented Developer", th: "AI-Augmented Developer" } satisfies Loc,
    body: {
        en: "Ability to leverage AI tools to maximize work efficiency across programming, design, content creation, and technical problem solving.",
        th: "มีความสามารถในการใช้งานเครื่องมือ AI เพื่อเพิ่มประสิทธิภาพในการทำงานได้อย่างเต็มประสิทธิภาพ โดยสามารถนำ AI มาช่วยในกระบวนการทำงานต่าง ๆ เช่น การพัฒนาโปรแกรม การออกแบบ การสร้างคอนเทนต์ และการแก้ปัญหาเชิงเทคนิค เพื่อช่วยลดระยะเวลาในการทำงานและเพิ่มคุณภาพของผลงาน",
    } satisfies Loc,
    items: {
        en: [
            "Code development & technical troubleshooting",
            "UI/UX creation and enhancement",
            "Idea generation and content creation",
            "Data analysis and workflow optimization",
            "Boosting productivity in project development",
        ],
        th: [
            "การช่วยพัฒนาโค้ดและแก้ปัญหาทางเทคนิค",
            "การสร้างและปรับปรุง UI/UX",
            "การสร้างไอเดียและคอนเทนต์",
            "การวิเคราะห์ข้อมูลและปรับปรุง Workflow",
            "การเพิ่ม Productivity ในกระบวนการพัฒนาโปรเจค",
        ],
    } satisfies LocList,
    footer: {
        en: "Deep understanding of AI-assisted workflows to unlock maximum potential in real-world application.",
        th: "มีความเข้าใจในการใช้ AI เป็นเครื่องมือช่วยงาน (AI-assisted workflow) เพื่อดึงศักยภาพของเครื่องมือให้เกิดประโยชน์สูงสุดในการทำงานจริง",
    } satisfies Loc,
};

/* -------------------------------------------------------------------- stats */

export const stats: { value: string; label: Loc }[] = [
    { value: "2+", label: { en: "Years Experience", th: "ประสบการณ์การทำงาน" } },
    { value: String(projects.length), label: { en: "Projects Completed", th: "ผลงานทั้งหมด" } },
    { value: "1", label: { en: "App on Google Play", th: "แอปบน Google Play" } },
    { value: "EN / TH", label: { en: "Working Languages", th: "ภาษาที่ใช้ทำงาน" } },
];

/* ---------------------------------------------------------------- navigation */

export const navItems = [
    { href: "/", label: { en: "Home", th: "หน้าแรก" } satisfies Loc, cmd: "home" },
    { href: "/experience", label: { en: "Experience", th: "ประสบการณ์" } satisfies Loc, cmd: "experience" },
    { href: "/projects", label: { en: "Projects", th: "ผลงาน" } satisfies Loc, cmd: "projects" },
    { href: "/skills", label: { en: "Skills", th: "ทักษะ" } satisfies Loc, cmd: "skills" },
    { href: "/contact", label: { en: "Contact", th: "ติดต่อ" } satisfies Loc, cmd: "contact" },
] as const;
