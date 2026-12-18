export const portfolioData = {
  profile: {
    name: "Yandrapu Pradeep",
    role: "Full-Stack Software Engineer",
    tagline:
      "Designing and shipping full-stack consumer platforms, RBAC-hardened admin portals, payment & courier webhooks, and 99.9% uptime Linux VPS systems.",
    summary:
      "Full-Stack Software Engineer with hands-on experience building, deploying, and maintaining production web applications and data-dense administrative dashboards. Proficient in React.js, Next.js, Node.js, Express.js, TypeScript, PostgreSQL, and MySQL. Specialized in architecting secure Role-Based Access Control (RBAC) systems, third-party payment/logistics integrations (Stripe, Razorpay), relational database migrations, and Linux VPS infrastructure (Nginx, PM2). Proven track record taking 5+ client platforms from initial architecture to live production deployment.",
    location: "Hyderabad, India",
    relocation: "Open to Relocation",
    availability: "Available for Full-Stack Roles",
    email: "yandrapupradeep@gmail.com",
    phone: "+91 9704451817",
    github: "https://github.com/Yandrapu1",
    linkedin: "https://linkedin.com/in/yandrapu-pradeep-dev",
    avatar: "/images/image.png",
    heroImage: "/images/hero-architect.jpg"
  },
  metrics: [
    {
      id: "platforms",
      value: 5,
      suffix: "+",
      label: "Live Client Platforms",
      detail: "Storefronts & admin portals shipped end-to-end"
    },
    {
      id: "uptime",
      value: 99.9,
      decimals: 1,
      suffix: "%",
      label: "Production VPS Uptime",
      detail: "Ubuntu Linux, Nginx SSL & PM2 clustering"
    },
    {
      id: "portals",
      value: 4,
      suffix: "",
      label: "RBAC Admin Portals",
      detail: "Fittza, Vasavi Ayurveda, Vasavi Astrology & Sree Sharma"
    },
    {
      id: "migration",
      value: 0,
      suffix: " Loss",
      label: "Neon → VPS Migration",
      detail: "Zero-data-loss pg_dump & pg_restore cutover"
    }
  ],
  pipelineStages: [
    {
      id: "frontend",
      step: "01",
      title: "Storefront & Admin UI",
      subtitle: "React.js · Next.js · Technical SEO",
      description:
        "Responsive customer storefronts paired with data-dense administrative dashboards featuring multi-column filtering, server-side pagination, and OpenGraph + XML sitemap SEO.",
      highlights: [
        "React.js & Next.js storefront experiences across e-commerce & booking",
        "Data-dense admin tables with multi-column filters & server pagination",
        "Automated XML sitemaps, robots.txt, OpenGraph & Search Console"
      ],
      stack: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "OpenGraph SEO"]
    },
    {
      id: "security",
      step: "02",
      title: "RBAC & Auth Guard",
      subtitle: "HTTP-Only JWT · OAuth 2.0 · Audit Logs",
      description:
        "Strict privilege separation preventing unauthorized escalation across customer and administrative endpoints using signed HTTP-only cookies and route middleware.",
      highlights: [
        "Role-Based Access Control (RBAC) matrix for admin & staff scopes",
        "HTTP-only JWT sessions, Google OAuth 2.0 & bcrypt password hashing",
        "Tamper-evident audit logging for inventory & order state mutations"
      ],
      stack: ["Node.js", "Express.js", "HTTP-Only JWT", "Google OAuth 2.0", "RBAC"]
    },
    {
      id: "webhooks",
      step: "03",
      title: "Payments & Webhooks",
      subtitle: "Razorpay · Stripe · Logistics APIs",
      description:
        "Real-time HMAC-verified webhook listeners that synchronize payment capture, trigger third-party courier dispatch, and fire automated receipts & kitchen alerts.",
      highlights: [
        "Razorpay & Stripe checkout flows with signature-verified webhooks",
        "Automated third-party courier & shipment status synchronization",
        "Instant order receipts and real-time kitchen-dispatch alerts"
      ],
      stack: ["Razorpay", "Stripe", "REST Webhooks", "Courier APIs", "Postman"]
    },
    {
      id: "infra",
      step: "04",
      title: "Linux VPS & DB Ops",
      subtitle: "PostgreSQL · MySQL · Nginx · PM2",
      description:
        "Production workloads hosted on Ubuntu Linux VPS with Nginx reverse proxy, SSL termination, PM2 clustering, query tuning, and zero-loss database migrations.",
      highlights: [
        "Zero-data-loss Neon Cloud → Hostinger VPS PostgreSQL migration",
        "Ubuntu Linux, Nginx reverse proxy + SSL & PM2 cluster orchestration",
        "Production bottleneck diagnostics via log analysis & query tuning"
      ],
      stack: ["PostgreSQL", "MySQL", "Ubuntu Linux", "Nginx SSL", "PM2"]
    }
  ],
  projects: [
    {
      id: "fittza",
      title: "Fittza",
      subtitle: "Consumer Storefront & Centralized RBAC Back-Office",
      category: "Admin Portals & RBAC",
      period: "2025 – Present",
      client: "Akhilagna IT Services Pvt Ltd",
      image: "/images/fittza_frontend.png",
      adminImage: "/images/fittza_admin.png",
      liveUrl: "https://fittza.com",
      adminUrl: "https://fittza.com/admin/login",
      description:
        "Consumer e-commerce storefront paired with a centralized RBAC admin portal for dynamic inventory tracking, multi-column filtering, server-side pagination, and audit logging.",
      stack: ["React.js", "Next.js", "Node.js", "PostgreSQL", "RBAC", "Nginx", "PM2"],
      architecture: {
        auth: "HTTP-only JWT + RBAC Role Middleware",
        payments: "Razorpay Gateway + Webhook Sync",
        infra: "Ubuntu VPS · Nginx SSL · PM2 Cluster"
      }
    },
    {
      id: "vasavi-ayurveda",
      title: "Vasavi Ayurveda",
      subtitle: "Ayurvedic E-Commerce & Dedicated Subdomain Admin",
      category: "E-Commerce & Payments",
      period: "2025 – Present",
      client: "Akhilagna IT Services Pvt Ltd",
      image: "/images/vasavi_frontend.png",
      adminImage: "/images/vasaviayurveda_admin.png",
      liveUrl: "https://vasaviayurveda.com",
      adminUrl: "https://admin.vasaviayurveda.com/admin/signin",
      description:
        "Production e-commerce platform and isolated subdomain admin portal powered by Razorpay payment webhooks and third-party courier tracking synchronization.",
      stack: ["React.js", "Node.js", "Express.js", "MySQL", "Razorpay", "Logistics APIs"],
      architecture: {
        auth: "Subdomain Admin Sign-In + HTTP-only JWT",
        payments: "Razorpay + Real-Time Courier Webhooks",
        infra: "Nginx Subdomain Routing · SSL · PM2"
      }
    },
    {
      id: "vasavi-astrology",
      title: "Vasavi Astrology",
      subtitle: "Consultation Scheduling & Client Intake Admin Portal",
      category: "Admin Portals & RBAC",
      period: "2025 – Present",
      client: "Akhilagna IT Services Pvt Ltd",
      image: "/images/vasaviastrology_frontend.png",
      adminImage: "/images/vasaviastrology_admin.png",
      liveUrl: "https://vasaviastrology.com",
      adminUrl: "https://vasaviastrology.com/admin/login",
      description:
        "Online consultation scheduling platform with structured client intake workflows, OAuth 2.0 + HTTP-only JWT route protection, and a dedicated booking operations portal.",
      stack: ["React.js", "TypeScript", "Node.js", "PostgreSQL", "OAuth 2.0", "RBAC"],
      architecture: {
        auth: "Google OAuth 2.0 + HTTP-only JWT",
        payments: "Razorpay Service Checkout + Webhooks",
        infra: "Ubuntu Linux VPS · Nginx · PM2"
      }
    },
    {
      id: "sree-sharma",
      title: "Sree Sharma Astrology",
      subtitle: "Vedic Astrology Platform & Subdomain Admin Portal",
      category: "Admin Portals & RBAC",
      period: "2025 – Present",
      client: "Akhilagna IT Services Pvt Ltd",
      image: "/images/sreesharma_frontend.png",
      adminImage: "/images/sreesharma_admin.png",
      liveUrl: "https://sreesharma.com/",
      adminUrl: "https://admin.sreesharma.com/",
      description:
        "Vedic astrology, Vastu, and consultation booking platform paired with an isolated subdomain administrative portal for service scheduling, client records, and content operations.",
      stack: ["React.js", "Next.js", "Node.js", "Express.js", "PostgreSQL", "RBAC", "Nginx"],
      architecture: {
        auth: "Subdomain Admin Portal + HTTP-only JWT",
        payments: "Service Booking & Automated Confirmations",
        infra: "Nginx Subdomain Routing · SSL · PM2"
      }
    },
    {
      id: "bagel-master",
      title: "Bagel Master",
      subtitle: "UK Cafe Ordering Platform & Zero-Loss DB Migration",
      category: "Cloud & Migration",
      period: "May 2025 – Jul 2025",
      client: "Freelance / UK Client",
      image: "/images/bagelmaster_frontend.png",
      adminImage: null,
      liveUrl: "https://bagelmaster.co.uk",
      adminUrl: null,
      description:
        "UK food-ordering web application featuring real-time menu management, Stripe checkout with kitchen-dispatch alerts, SEO architecture, and a zero-loss Neon-to-VPS PostgreSQL migration.",
      stack: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Stripe", "Hostinger VPS"],
      architecture: {
        auth: "Session + Admin Management Portal",
        payments: "Stripe Checkout + Kitchen Dispatch Alerts",
        infra: "Self-Hosted PostgreSQL on Hostinger VPS"
      }
    }
  ],
  experience: [
    {
      id: "akhilagna",
      role: "Junior Software Engineer — Full Stack",
      company: "Akhilagna IT Services Pvt Ltd",
      period: "Oct 2025 – Present",
      location: "Hyderabad, India",
      highlights: [
        "Architected and shipped full-stack features and administrative portals across 4+ client platforms: Fittza (fittza.com & fittza.com/admin/login), Vasavi Ayurveda (vasaviayurveda.com & admin.vasaviayurveda.com/admin/signin), Vasavi Astrology (vasaviastrology.com & vasaviastrology.com/admin/login), and Sree Sharma Astrology (sreesharma.com & admin.sreesharma.com).",
        "Designed and built centralized Admin Dashboards with Role-Based Access Control (RBAC), multi-column data filtering, server-side pagination, dynamic inventory tracking, and audit logging.",
        "Secured customer and admin routes using HTTP-only JWTs, OAuth 2.0, and route middleware to prevent unauthorized privilege escalation.",
        "Integrated Razorpay payment gateways and third-party courier APIs with real-time webhook listeners for automated order status synchronization.",
        "Deployed and maintained production workloads on Ubuntu Linux VPS using Nginx reverse proxy, SSL configurations, and PM2 process clustering, ensuring 99.9% uptime.",
        "Diagnosed production bottlenecks and operational issues through server log analysis, API testing, and database query tuning."
      ]
    },
    {
      id: "bagelmaster",
      role: "Full-Stack Developer",
      company: "Bagel Master (Freelance / UK Client)",
      period: "May 2025 – Jul 2025",
      location: "Remote · UK Client",
      highlights: [
        "Co-engineered a production food-ordering platform and admin management portal (bagelmaster.co.uk) using React.js, Node.js, Express.js, and PostgreSQL.",
        "Integrated Stripe payment processing and customer checkout flows with automated order receipts and kitchen-dispatch alerts.",
        "Executed a zero-data-loss database migration from Neon Cloud to a self-hosted PostgreSQL instance on Hostinger VPS using pg_dump and pg_restore, maintaining relational constraints and cutting infrastructure cost.",
        "Configured technical SEO architecture (OpenGraph metadata, automated XML sitemaps, robots.txt) and Google Search Console/Analytics to boost search discoverability."
      ]
    }
  ],
  skills: [
    {
      category: "Languages",
      items: ["JavaScript (ES6+)", "TypeScript", "SQL", "Python"]
    },
    {
      category: "Frontend",
      items: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Responsive UI/UX"]
    },
    {
      category: "Backend & APIs",
      items: ["Node.js", "Express.js", "RESTful Architecture", "Webhooks", "Middleware Design"]
    },
    {
      category: "Databases & Storage",
      items: ["PostgreSQL", "MySQL", "pg_dump / pg_restore", "Query Tuning"]
    },
    {
      category: "Auth & Security",
      items: ["HTTP-Only JWT", "Google OAuth 2.0", "RBAC", "bcrypt Hashing", "Session Management"]
    },
    {
      category: "DevOps & Integrations",
      items: ["Ubuntu Linux", "Nginx (SSL)", "PM2", "Hostinger VPS", "Stripe", "Razorpay", "Logistics APIs", "Google Search Console", "Google Analytics", "Postman"]
    }
  ],
  education: [
    {
      id: "btech",
      degree: "Bachelor of Technology (B.Tech) — Electronics & Communication Engineering",
      institution: "Dr. Lankapalli Bullayya College of Engineering, Andhra University",
      period: "2021 – 2025",
      score: "CGPA: 8.55 / 10"
    },
    {
      id: "mern",
      degree: "MERN Stack Trainee",
      institution: "Dr. Reddy’s Foundation",
      period: "2025",
      score: "Full-Stack Web Engineering"
    }
  ]
};
