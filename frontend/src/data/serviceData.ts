export interface ServiceFeature {
  icon: string;
  title: string;
  description: string;
}

export interface ServiceProcess {
  step: number;
  title: string;
  description: string;
}

export interface ServiceProject {
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  year: string;
  status: "live" | "in-progress" | "archived";
}

export interface ServiceData {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  heroIcon: string;
  accentColor: string;
  features: ServiceFeature[];
  process: ServiceProcess[];
  benefits: string[];
  projects?: ServiceProject[];   // only on software-development (or any service you choose)
  cta: {
    heading: string;
    subtext: string;
  };
}

export const servicesData: Record<string, ServiceData> = {
  "cybersecurity": {
    slug: "cybersecurity",
    title: "Cybersecurity",
    tagline: "Protect what matters. Before it's too late.",
    description:
      "We build multi-layered security architectures that keep your business protected against evolving cyber threats — from ransomware and phishing to insider attacks and zero-day exploits. Our team monitors, detects, and responds around the clock so you don't have to.",
    heroIcon: "shield-lock",
    accentColor: "#3b82f6",
    features: [
      {
        icon: "shield-check",
        title: "Threat Detection & Response",
        description:
          "Real-time monitoring with automated threat intelligence. We identify anomalies before they escalate into incidents, with 24/7 SOC coverage.",
      },
      {
        icon: "lock",
        title: "Endpoint Protection",
        description:
          "Secure every device on your network — laptops, servers, mobile endpoints — with next-gen antivirus, EDR, and zero-trust access policies.",
      },
      {
        icon: "firewall",
        title: "Firewall & Perimeter Defense",
        description:
          "Advanced next-gen firewalls, intrusion detection systems, and network segmentation to keep attackers out and contain any breach.",
      },
      {
        icon: "file-certificate",
        title: "Compliance & Auditing",
        description:
          "Stay compliant with ISO 27001, SOC 2, GDPR, and industry-specific regulations with regular security audits and documentation.",
      },
      {
        icon: "user-shield",
        title: "Security Awareness Training",
        description:
          "Your people are your first line of defense. We train your team to recognize phishing, social engineering, and insider threats.",
      },
      {
        icon: "bug",
        title: "Penetration Testing",
        description:
          "Simulate real-world attacks on your systems before hackers do. Our ethical hackers find vulnerabilities so you can fix them first.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Security Assessment",
        description:
          "We audit your existing infrastructure, identify vulnerabilities, and map your risk exposure across all systems and endpoints.",
      },
      {
        step: 2,
        title: "Strategy & Planning",
        description:
          "Based on the assessment, we design a layered security roadmap tailored to your business size, industry, and compliance needs.",
      },
      {
        step: 3,
        title: "Implementation",
        description:
          "We deploy security tools, configure firewalls, set up monitoring pipelines, and harden your systems — with minimal disruption.",
      },
      {
        step: 4,
        title: "Ongoing Monitoring",
        description:
          "Continuous 24/7 threat monitoring, monthly reports, and rapid incident response to keep your defenses current.",
      },
    ],
    benefits: [
      "Reduce breach risk by up to 85%",
      "Meet compliance requirements faster",
      "Minimize downtime from attacks",
      "Employee security awareness uplift",
      "Clear security posture visibility",
      "Rapid incident response SLAs",
    ],
    cta: {
      heading: "Ready to secure your business?",
      subtext:
        "Start with a free security assessment and understand exactly where your risks lie.",
    },
  },

  "network-management": {
    slug: "network-management",
    title: "Network Management",
    tagline: "A network that just works. Always.",
    description:
      "From design and deployment to ongoing monitoring and optimization, we manage your entire network infrastructure so your team stays connected and productive — with zero unplanned downtime as the goal.",
    heroIcon: "network",
    accentColor: "#06b6d4",
    features: [
      {
        icon: "router",
        title: "Network Design & Architecture",
        description:
          "Purpose-built network topologies for your office layout, workload profile, and growth plans — wired, wireless, and hybrid.",
      },
      {
        icon: "activity",
        title: "24/7 Network Monitoring",
        description:
          "We watch your network around the clock. Performance dashboards, bandwidth analytics, and instant alerting on anomalies.",
      },
      {
        icon: "wifi",
        title: "Wireless Infrastructure",
        description:
          "Enterprise-grade Wi-Fi deployments with optimized coverage, guest isolation, and seamless roaming across your premises.",
      },
      {
        icon: "server",
        title: "Switch & Router Management",
        description:
          "Configuration, firmware management, and ongoing tuning of all core switching and routing infrastructure.",
      },
      {
        icon: "speedboat",
        title: "Performance Optimization",
        description:
          "QoS tuning, traffic shaping, and bandwidth management to prioritize business-critical applications.",
      },
      {
        icon: "file-analytics",
        title: "Reporting & Analytics",
        description:
          "Monthly performance reports, capacity planning insights, and clear recommendations to keep your network ahead of demand.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Site Survey",
        description:
          "We assess your physical environment, existing infrastructure, and connectivity requirements across all your locations.",
      },
      {
        step: 2,
        title: "Network Design",
        description:
          "We architect a network design optimized for your traffic patterns, security requirements, and future scalability.",
      },
      {
        step: 3,
        title: "Deployment",
        description:
          "Professional installation of hardware and configuration of all network devices with minimal business disruption.",
      },
      {
        step: 4,
        title: "Managed Operations",
        description:
          "Ongoing monitoring, maintenance, firmware updates, and proactive issue resolution under a managed services agreement.",
      },
    ],
    benefits: [
      "99.9% uptime target across your network",
      "Faster troubleshooting & resolution times",
      "Predictable monthly networking costs",
      "Scalable infrastructure as you grow",
      "Improved application performance",
      "Reduced burden on internal IT staff",
    ],
    cta: {
      heading: "Let's build your ideal network.",
      subtext:
        "Get a free site survey and see what a well-managed network can do for your productivity.",
    },
  },

  "it-infrastructure": {
    slug: "it-infrastructure",
    title: "IT Infrastructure",
    tagline: "The backbone your business runs on.",
    description:
      "We design, deploy, and manage the full IT infrastructure stack — from servers and storage to virtualization and cloud — giving your business a reliable, scalable foundation without the overhead of managing it all in-house.",
    heroIcon: "building-skyscraper",
    accentColor: "#8b5cf6",
    features: [
      {
        icon: "server-2",
        title: "Server Deployment & Management",
        description:
          "Physical and virtual server setup, ongoing patching, performance tuning, and lifecycle management for your compute environment.",
      },
      {
        icon: "database",
        title: "Storage Solutions",
        description:
          "SAN, NAS, and cloud storage architectures designed for your performance, redundancy, and data retention requirements.",
      },
      {
        icon: "brand-virtualbox",
        title: "Virtualization",
        description:
          "VMware, Hyper-V, and cloud-native virtualization to maximize hardware utilization and improve workload flexibility.",
      },
      {
        icon: "cloud",
        title: "Cloud Integration",
        description:
          "Seamless hybrid and multi-cloud strategies connecting on-premise infrastructure to Azure, AWS, or Google Cloud.",
      },
      {
        icon: "refresh",
        title: "Backup & Disaster Recovery",
        description:
          "Automated backup solutions with tested disaster recovery plans to get you back online fast after any incident.",
      },
      {
        icon: "adjustments",
        title: "Infrastructure Monitoring",
        description:
          "Proactive health monitoring across all your infrastructure components with alerting and capacity planning.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Infrastructure Audit",
        description:
          "A thorough review of your existing hardware, software, and architecture to identify gaps, risks, and optimization opportunities.",
      },
      {
        step: 2,
        title: "Design & Roadmap",
        description:
          "We design an infrastructure blueprint aligned with your business goals, budget, and 3–5 year growth plan.",
      },
      {
        step: 3,
        title: "Implementation",
        description:
          "Structured rollout of new infrastructure components with thorough testing and documentation at every stage.",
      },
      {
        step: 4,
        title: "Managed Support",
        description:
          "Ongoing management, monitoring, and proactive maintenance under an SLA-backed managed services agreement.",
      },
    ],
    benefits: [
      "Reduced hardware capital expenditure",
      "Higher availability and uptime",
      "Faster recovery from failures",
      "Simplified vendor management",
      "Clear capacity and lifecycle visibility",
      "Expert support without hiring overheads",
    ],
    cta: {
      heading: "Ready to modernize your infrastructure?",
      subtext:
        "Start with a free infrastructure audit and get a clear picture of where you stand.",
    },
  },

  "data-solutions": {
    slug: "data-solutions",
    title: "Data Solutions",
    tagline: "Turn your data into your competitive edge.",
    description:
      "We help businesses collect, protect, manage, and extract value from their data — with solutions ranging from database management and data warehousing to analytics and business intelligence platforms.",
    heroIcon: "chart-dots",
    accentColor: "#10b981",
    features: [
      {
        icon: "database",
        title: "Database Management",
        description:
          "Expert administration of SQL and NoSQL databases — performance tuning, replication, backup, and schema optimization.",
      },
      {
        icon: "table",
        title: "Data Warehousing",
        description:
          "Centralize your business data in a structured, query-optimized warehouse for fast, reliable reporting and analytics.",
      },
      {
        icon: "chart-bar",
        title: "Business Intelligence",
        description:
          "BI dashboards and reports that turn raw data into clear insights for decision-makers across every department.",
      },
      {
        icon: "arrows-exchange",
        title: "Data Integration & ETL",
        description:
          "Connect disparate data sources with clean, reliable ETL pipelines that keep your systems in sync.",
      },
      {
        icon: "shield-lock",
        title: "Data Security & Compliance",
        description:
          "Encryption, access controls, audit trails, and compliance frameworks to keep sensitive data protected and auditable.",
      },
      {
        icon: "cloud-upload",
        title: "Data Migration",
        description:
          "Safe, zero-downtime migration of databases and data assets to new platforms or cloud environments.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Data Discovery",
        description:
          "We map your existing data sources, flows, and pain points to understand what you have and what you need.",
      },
      {
        step: 2,
        title: "Architecture Design",
        description:
          "We design a data architecture that fits your current needs and scales with future data volumes and use cases.",
      },
      {
        step: 3,
        title: "Build & Integrate",
        description:
          "We implement databases, pipelines, and analytics tools — integrating with your existing systems for a seamless experience.",
      },
      {
        step: 4,
        title: "Manage & Optimize",
        description:
          "Ongoing monitoring, query optimization, capacity planning, and support to keep your data infrastructure humming.",
      },
    ],
    benefits: [
      "Faster, more reliable reporting",
      "Single source of truth for your data",
      "Improved data quality and integrity",
      "Faster decision-making with better insights",
      "Reduced data management overhead",
      "Regulatory compliance confidence",
    ],
    cta: {
      heading: "Ready to unlock your data's potential?",
      subtext:
        "Talk to our data team and discover what's possible with a properly managed data strategy.",
    },
  },

  "it-support": {
    slug: "it-support",
    title: "IT Support",
    tagline: "Expert help when you need it. Fast.",
    description:
      "From day-to-day helpdesk requests to complex technical issues, our IT support team is your always-on partner — resolving problems quickly so your team can focus on work, not tech frustrations.",
    heroIcon: "headset",
    accentColor: "#f59e0b",
    features: [
      {
        icon: "phone",
        title: "Helpdesk Support",
        description:
          "Responsive Level 1, 2, and 3 support via phone, email, and remote tools. Most issues resolved in the first contact.",
      },
      {
        icon: "desktop",
        title: "Remote & On-Site Support",
        description:
          "Remote desktop support for quick fixes, on-site engineers for hardware issues that need hands-on attention.",
      },
      {
        icon: "device-laptop",
        title: "Device Management",
        description:
          "Procurement, setup, imaging, and lifecycle management for laptops, desktops, mobile devices, and peripherals.",
      },
      {
        icon: "tool",
        title: "Break/Fix Services",
        description:
          "Fast hardware diagnostics and repair for servers, workstations, printers, and networking equipment.",
      },
      {
        icon: "apps",
        title: "Software Support",
        description:
          "Installation, licensing, updates, and troubleshooting for business applications and productivity suites.",
      },
      {
        icon: "users",
        title: "Onboarding & Offboarding",
        description:
          "Seamless user account setup, device provisioning, and access management when staff join or leave.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Ticket & Triage",
        description:
          "Issues are logged, prioritized by severity, and assigned to the right engineer — automatically, with no chasing needed.",
      },
      {
        step: 2,
        title: "Remote Resolution",
        description:
          "Most issues are resolved remotely within minutes using secure remote access tools, with no site visit needed.",
      },
      {
        step: 3,
        title: "Escalation if Needed",
        description:
          "Complex issues are escalated smoothly to senior engineers or on-site teams with full context already shared.",
      },
      {
        step: 4,
        title: "Root Cause & Prevention",
        description:
          "After resolution, we document root causes and recommend changes to prevent the same issue recurring.",
      },
    ],
    benefits: [
      "Fast response times, day or night",
      "Reduced employee downtime",
      "Predictable support costs",
      "Proactive maintenance reduces incidents",
      "Dedicated account manager",
      "Clear SLAs with performance reporting",
    ],
    cta: {
      heading: "Stop fighting fires. Get proactive support.",
      subtext:
        "Talk to us about a support plan that fits your team size and budget.",
    },
  },

  "it-consulting": {
    slug: "it-consulting",
    title: "IT Consulting",
    tagline: "Strategy that aligns technology with your business goals.",
    description:
      "We help businesses make smarter technology decisions — from digital transformation roadmaps and vendor evaluations to technology audits and IT budgeting. Our consultants work as an extension of your leadership team.",
    heroIcon: "presentation-analytics",
    accentColor: "#ec4899",
    features: [
      {
        icon: "map",
        title: "IT Strategy & Roadmapping",
        description:
          "We work with your leadership team to build a clear, prioritized technology roadmap aligned with your 1–3 year business plan.",
      },
      {
        icon: "transform",
        title: "Digital Transformation",
        description:
          "We guide organizations through modernization initiatives — from cloud migration to process automation and platform consolidation.",
      },
      {
        icon: "coin",
        title: "IT Budgeting & Cost Optimization",
        description:
          "We review your IT spend, identify waste, and build a structured budget that aligns costs with business priorities.",
      },
      {
        icon: "checklist",
        title: "Vendor Evaluation & Management",
        description:
          "Objective evaluation of technology vendors and products so you make procurement decisions based on data, not sales pitches.",
      },
      {
        icon: "clipboard-check",
        title: "Technology Audits",
        description:
          "A full review of your existing technology stack to surface risks, redundancies, and missed opportunities.",
      },
      {
        icon: "git-branch",
        title: "Project & Change Management",
        description:
          "Structured project management for major IT initiatives, with change management to drive adoption across your organization.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Discovery",
        description:
          "We meet your team, understand your business model, goals, and current technology state through workshops and interviews.",
      },
      {
        step: 2,
        title: "Analysis",
        description:
          "We analyze your technology environment, competitive landscape, and industry best practices to identify key opportunities.",
      },
      {
        step: 3,
        title: "Recommendations",
        description:
          "We deliver a clear, actionable report with prioritized recommendations, business cases, and an implementation roadmap.",
      },
      {
        step: 4,
        title: "Implementation Support",
        description:
          "We remain engaged as advisors during execution — reviewing progress, adjusting plans, and ensuring you hit your goals.",
      },
    ],
    benefits: [
      "Clearer technology direction",
      "Avoid costly technology mistakes",
      "Objective, vendor-neutral advice",
      "Better ROI on IT investments",
      "Faster decision-making processes",
      "Alignment between IT and business goals",
    ],
    cta: {
      heading: "Let's build your technology strategy together.",
      subtext:
        "Book a discovery call and see how strategic IT advice can transform your business outcomes.",
    },
  },

  // ─── Software Development ──────────────────────────────────────────────────
  "software-development": {
    slug: "software-development",
    title: "Software Development",
    tagline: "Custom software built to fit your business, not the other way around.",
    description:
      "We design and build web and mobile applications from the ground up — clean architecture, modern tech stacks, and a product-first mindset. Whether you need an internal tool, a customer-facing platform, or a full SaaS product, we deliver software that works and scales.",
    heroIcon: "code",
    accentColor: "#f97316",
    features: [
      {
        icon: "layout",
        title: "Web Application Development",
        description:
          "Full-stack web apps built with React, Next.js, Node.js, and modern backend frameworks — responsive, fast, and production-ready.",
      },
      {
        icon: "device-mobile",
        title: "Mobile App Development",
        description:
          "Cross-platform iOS and Android apps using React Native — one codebase, native performance, deployed to both stores.",
      },
      {
        icon: "api",
        title: "API Design & Integration",
        description:
          "RESTful and GraphQL APIs built for scale, with clean documentation and integrations into third-party platforms and services.",
      },
      {
        icon: "database",
        title: "Database Architecture",
        description:
          "Schema design, query optimization, and database selection (PostgreSQL, MySQL, MongoDB) matched to your data model.",
      },
      {
        icon: "cloud",
        title: "Cloud Deployment & DevOps",
        description:
          "CI/CD pipelines, containerized deployments on AWS, Azure, or GCP, and infrastructure-as-code for repeatable, reliable releases.",
      },
      {
        icon: "refresh",
        title: "Maintenance & Iteration",
        description:
          "Post-launch support, bug fixes, performance monitoring, and feature iteration so your product keeps improving over time.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Discovery & Scoping",
        description:
          "We dig into your requirements, map user flows, and define the scope, tech stack, and delivery timeline before a line of code is written.",
      },
      {
        step: 2,
        title: "Design & Prototype",
        description:
          "Wireframes and interactive prototypes so you can see and test the product before we build it — catching problems early when they're cheap to fix.",
      },
      {
        step: 3,
        title: "Build & Test",
        description:
          "Iterative development in sprints with continuous testing — unit, integration, and end-to-end — so quality is baked in, not bolted on.",
      },
      {
        step: 4,
        title: "Deploy & Support",
        description:
          "Production deployment with monitoring, performance tracking, and a clear handover — or ongoing managed development if you need it.",
      },
    ],
    benefits: [
      "Software built exactly for your workflow",
      "Modern, maintainable codebases",
      "Faster time-to-market with sprint delivery",
      "Scalable architecture from day one",
      "Full source code ownership",
      "Ongoing support and feature development",
    ],
    projects: [
      {
        title: "Hotel Management System",
        description:
          "A full-featured hotel operations platform covering room reservations, guest check-in/check-out, billing, housekeeping scheduling, and occupancy reporting — built for a mid-size hotel in Vadodara.",
        tags: ["React", "Node.js", "PostgreSQL", "REST API"],
        githubUrl: "https://github.com/corehexsolutions/hotel-management",
        year: "2024",
        status: "live",
      },
      {
        title: "Inventory & Billing Software",
        description:
          "Desktop-class web application for managing product inventory, purchase orders, vendor accounts, and GST-compliant invoicing for retail businesses.",
        tags: ["React", "Express", "MySQL", "PDF generation"],
        githubUrl: "https://github.com/corehexsolutions/inventory-billing",
        year: "2024",
        status: "live",
      },
      {
        title: "Employee Attendance Portal",
        description:
          "RFID and biometric-integrated attendance tracking system with shift management, leave requests, payroll export, and manager dashboards.",
        tags: ["Next.js", "Prisma", "PostgreSQL", "RFID integration"],
        githubUrl: "https://github.com/corehexsolutions/attendance-portal",
        year: "2023",
        status: "live",
      },
      {
        title: "School ERP System",
        description:
          "End-to-end school management covering student enrollment, fee collection, timetable generation, exam results, and parent communication via SMS/email.",
        tags: ["React", "Node.js", "MongoDB", "Twilio"],
        githubUrl: "https://github.com/corehexsolutions/school-erp",
        year: "2023",
        status: "live",
      },
      {
        title: "Real Estate Listing Platform",
        description:
          "Property search and listing platform with advanced filters, map-based search, agent dashboards, and lead management for a local real estate firm.",
        tags: ["Next.js", "Tailwind CSS", "Supabase", "Google Maps API"],
        githubUrl: "https://github.com/corehexsolutions/realestate-platform",
        liveUrl: "https://properties.corehexsolutions.com",
        year: "2024",
        status: "live",
      },
      {
        title: "Field Service Mobile App",
        description:
          "Mobile application for field technicians to receive job assignments, log work orders, capture signatures, and sync data offline when connectivity is limited.",
        tags: ["React Native", "SQLite", "Node.js", "Push notifications"],
        githubUrl: "https://github.com/corehexsolutions/field-service-app",
        year: "2025",
        status: "in-progress",
      },
    ],
    cta: {
      heading: "Have a project in mind?",
      subtext:
        "Share what you're trying to build and we'll tell you how we'd approach it — no commitment needed.",
    },
  },

  // ─── Hardware Support ──────────────────────────────────────────────────

  "hardware-support": {
    slug: "hardware-support",
    title: "Hardware Support",
    tagline: "Reliable hardware. Seamless performance. Zero hassle.",
    description:
      "From laptop and desktop repairs to complete hardware installations, COREHEX Solutions provides reliable IT hardware support for homes, offices, and businesses. We diagnose, repair, upgrade, and maintain your devices to ensure optimal performance, minimize downtime, and extend hardware lifespan.",
    heroIcon: "monitor-cog",
    accentColor: "#0ea5e9",
    features: [
      {
        icon: "laptop",
        title: "Laptop & Desktop Repair",
        description:
          "Professional diagnosis and repair of laptops and desktop computers, including motherboard issues, display replacement, keyboard problems, power failures, and hardware-related faults.",
      },
      {
        icon: "cpu",
        title: "Hardware Upgrades",
        description:
          "Improve system performance with RAM upgrades, SSD installations, storage expansion, processor upgrades, and compatible hardware replacements.",
      },
      {
        icon: "monitor",
        title: "Display & Peripheral Support",
        description:
          "Repair and replacement support for laptop screens, desktop monitors, keyboards, mice, webcams, speakers, and other computer peripherals.",
      },
      {
        icon: "printer",
        title: "Printer & Scanner Support",
        description:
          "Installation, configuration, troubleshooting, and maintenance of office printers, scanners, multifunction devices, and network printing solutions.",
      },
      {
        icon: "settings",
        title: "Hardware Diagnostics",
        description:
          "Detailed hardware inspections and troubleshooting to identify overheating, boot failures, battery issues, power problems, faulty components, and system performance issues.",
      },
      {
        icon: "wrench",
        title: "Installation & Maintenance",
        description:
          "Professional hardware installation, device configuration, preventive maintenance, component replacement, and IT equipment servicing for homes and businesses.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Issue Assessment",
        description:
          "We understand your hardware problem, collect device details, and identify the symptoms affecting your laptop, desktop, or peripheral.",
      },
      {
        step: 2,
        title: "Diagnosis & Quotation",
        description:
          "We perform hardware diagnostics, identify faulty components, and provide repair recommendations with estimated costs before proceeding.",
      },
      {
        step: 3,
        title: "Repair & Replacement",
        description:
          "Our technicians carry out the required repairs, component replacements, hardware upgrades, and installations using compatible components.",
      },
      {
        step: 4,
        title: "Testing & Handover",
        description:
          "We thoroughly test the repaired device, verify hardware functionality, and hand it over with recommendations for future maintenance.",
      },
    ],
    benefits: [
      "Reliable laptop and desktop repair solutions",
      "Reduced hardware-related downtime",
      "Cost-effective repair instead of unnecessary replacement",
      "Improved system performance through hardware upgrades",
      "Professional on-site and remote technical assistance",
      "Preventive maintenance for longer device lifespan",
    ],
    cta: {
      heading: "Need reliable hardware support?",
      subtext:
        "From a faulty laptop to complete office hardware maintenance, COREHEX Solutions is here to help. Contact us today for expert assistance.",
    },
  },

  // ─── Network Security ──────────────────────────────────────────────────

  "network-security": {
    slug: "network-security",
    title: "Network Security",
    tagline: "Secure your network. Protect your business.",
    description:
      "COREHEX Solutions delivers comprehensive network security solutions to protect your business infrastructure, connected devices, and sensitive information from unauthorized access and evolving cyber threats. From firewall configuration and VPN protection to intrusion detection and secure wireless networking, we help businesses build a safer, more resilient network environment.",
    heroIcon: "shield-check",
    accentColor: "#2563eb",
    features: [
      {
        icon: "shield",
        title: "Firewall Configuration & Management",
        description:
          "Deployment, configuration, and management of hardware and software firewalls to control network traffic, block unauthorized access, and protect internal business resources.",
      },
      {
        icon: "lock",
        title: "VPN & Secure Remote Access",
        description:
          "Secure remote connectivity through site-to-site and client-to-site VPN solutions, allowing employees to access business networks and resources safely from remote locations.",
      },
      {
        icon: "scan-eye",
        title: "Intrusion Detection & Prevention",
        description:
          "Implement IDS and IPS solutions to monitor network traffic, identify suspicious activities, detect potential attacks, and prevent unauthorized network access.",
      },
      {
        icon: "wifi",
        title: "Wireless Network Security",
        description:
          "Secure business Wi-Fi infrastructure with WPA2/WPA3 encryption, access restrictions, guest network isolation, and wireless access point security configurations.",
      },
      {
        icon: "network",
        title: "Network Access Control",
        description:
          "Control who and what can connect to your network through access policies, VLAN segmentation, device restrictions, and secure authentication mechanisms.",
      },
      {
        icon: "activity",
        title: "Network Monitoring & Threat Analysis",
        description:
          "Monitor network activity, analyze traffic patterns, identify unusual behavior, and investigate potential security incidents to maintain a secure network environment.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Network Security Assessment",
        description:
          "We evaluate your existing network infrastructure, firewall configurations, connected devices, access permissions, and potential security vulnerabilities.",
      },
      {
        step: 2,
        title: "Security Planning & Design",
        description:
          "We develop a network security strategy based on your business requirements, infrastructure, risk exposure, and operational needs.",
      },
      {
        step: 3,
        title: "Security Implementation",
        description:
          "We configure firewalls, VPN connections, network segmentation, secure wireless access, and intrusion detection mechanisms to strengthen your network defenses.",
      },
      {
        step: 4,
        title: "Monitoring & Maintenance",
        description:
          "We review security events, update configurations, monitor network activity, and recommend improvements to maintain long-term network protection.",
      },
    ],
    benefits: [
      "Protection against unauthorized network access",
      "Improved firewall and network security configurations",
      "Secure remote connectivity for employees",
      "Reduced exposure to network-based cyber threats",
      "Better visibility into network activity",
      "Stronger access control and network segmentation",
    ],
    cta: {
      heading: "Is your business network secure?",
      subtext:
        "Protect your business from network vulnerabilities with professional firewall, VPN, wireless security, and network protection solutions from COREHEX Solutions.",
    },
  },

  // ─── CCTV Installation ──────────────────────────────────────────────────

  "cctv-installation": {
    slug: "cctv-installation",
    title: "CCTV Installation",
    tagline: "Complete surveillance. Smarter security. Total peace of mind.",
    description:
      "COREHEX Solutions delivers end-to-end CCTV surveillance and security solutions for residential, commercial, and industrial environments. From security assessment and camera placement to professional installation, DVR/NVR configuration, remote mobile monitoring, and ongoing maintenance, we build reliable surveillance systems tailored to your property, security requirements, and budget. Protect your premises with intelligent monitoring, dependable recording, and secure access to your cameras anytime, anywhere.",

    heroIcon: "cctv",
    accentColor: "#0ea5e9",

    features: [
      {
        icon: "camera",
        title: "HD & IP CCTV Camera Installation",
        description:
          "Installation of HD analog, Full HD, and IP-based surveillance cameras for homes, offices, retail stores, warehouses, and industrial premises. We plan camera positioning for effective coverage of entrances, exits, parking areas, workspaces, and other critical locations.",
      },
      {
        icon: "video",
        title: "DVR, NVR & Video Recording Systems",
        description:
          "Complete DVR and NVR installation, configuration, and integration with surveillance cameras. We configure recording schedules, motion-based recording, playback, storage capacity, and video management for reliable footage access.",
      },
      {
        icon: "smartphone",
        title: "Remote Mobile & Desktop Monitoring",
        description:
          "Access your CCTV cameras remotely using smartphones, tablets, and computers. We configure secure remote viewing, live camera feeds, playback access, and notifications through compatible surveillance applications.",
      },
      {
        icon: "eye",
        title: "Smart Surveillance & Motion Detection",
        description:
          "Configure motion detection, event-based recording, intrusion alerts, and supported smart surveillance features. Improve security awareness by monitoring important areas and receiving notifications when relevant activity is detected.",
      },
      {
        icon: "network",
        title: "CCTV Networking & Structured Cabling",
        description:
          "Professional CCTV networking with PoE switches, Ethernet cabling, network configuration, IP camera integration, and connectivity troubleshooting. We build organized surveillance infrastructure for individual properties and multi-camera installations.",
      },
      {
        icon: "hard-drive",
        title: "Storage & Backup Configuration",
        description:
          "Configure surveillance-grade storage drives, recording retention settings, storage capacity, and recording management to maintain footage availability according to your security and operational requirements.",
      },
      {
        icon: "settings",
        title: "CCTV System Upgrade & Integration",
        description:
          "Upgrade existing surveillance infrastructure with additional cameras, improved recording equipment, IP camera integration, remote viewing, and compatible security system components.",
      },
      {
        icon: "wrench",
        title: "CCTV Repair & Annual Maintenance",
        description:
          "Troubleshooting and maintenance of cameras, DVR/NVR systems, power supplies, connectors, cabling, network connectivity, and recording equipment. Preventive inspections help maintain reliable surveillance performance.",
      },
    ],

    process: [
      {
        step: 1,
        title: "Site Survey & Security Assessment",
        description:
          "We assess your property, identify vulnerable areas, understand your security requirements, and determine suitable camera locations, viewing angles, lighting conditions, and coverage requirements.",
      },
      {
        step: 2,
        title: "System Design & Customized Quotation",
        description:
          "We prepare a surveillance solution based on your property layout and budget, recommending suitable camera types, camera quantities, DVR/NVR systems, storage capacity, cabling, and installation requirements.",
      },
      {
        step: 3,
        title: "Professional Installation & Configuration",
        description:
          "We install cameras, route and terminate cables, configure recording equipment, establish network connectivity, adjust camera angles, and set up remote monitoring wherever supported.",
      },
      {
        step: 4,
        title: "Testing, Training & Handover",
        description:
          "We test live camera feeds, recording, playback, motion detection, storage, and remote access. We also guide you through basic system operation and provide the necessary handover details.",
      },
    ],

    benefits: [
      "Improved security for residential and commercial properties",
      "Customized camera placement and surveillance coverage",
      "Live camera viewing from compatible mobile devices",
      "Reliable video recording and playback access",
      "Scalable CCTV solutions for future expansion",
      "Better visibility of entrances, exits, and critical areas",
      "Professional installation and organized cabling",
      "Ongoing troubleshooting and maintenance support",
    ],

    cta: {
      heading: "Let's make your property more secure.",
      subtext:
        "Whether you need a single security camera or a complete multi-camera surveillance system, COREHEX Solutions provides professional CCTV design, installation, configuration, and maintenance. Request a site survey and get a customized quotation for your property.",
    },
  },

  // ─── Data Analytics ──────────────────────────────────────────────────

  "data-analytics": {
    slug: "data-analytics",
    title: "Data Analytics",
    tagline: "Turn Business Data Into Smarter Decisions.",
    description:
      "COREHEX Solutions helps businesses transform raw data into meaningful insights through data analysis, interactive dashboards, reporting, and data visualization. We help you understand business performance, identify trends, monitor key metrics, and make informed decisions using your existing business data.",

    heroIcon: "chart-dots",
    accentColor: "#8b5cf6",

    features: [
      {
        icon: "database",
        title: "Data Collection & Integration",
        description:
          "Collect, organize, and combine data from spreadsheets, databases, business applications, and multiple data sources."
      },
      {
        icon: "chart",
        title: "Business Intelligence & Reporting",
        description:
          "Create meaningful business reports that help track performance, understand trends, and support better decision-making."
      },
      {
        icon: "chart-dots",
        title: "Interactive Dashboards",
        description:
          "Build easy-to-understand dashboards to monitor business KPIs, sales performance, operations, and important metrics."
      },
      {
        icon: "layers",
        title: "Data Cleaning & Transformation",
        description:
          "Improve data quality by organizing records, removing duplicates, handling inconsistencies, and preparing data for analysis."
      },
      {
        icon: "file",
        title: "Automated Reporting",
        description:
          "Reduce repetitive manual reporting through structured reporting workflows and automated data updates where supported."
      },
      {
        icon: "activity",
        title: "Trend & Performance Analysis",
        description:
          "Analyze historical business data to identify patterns, performance changes, opportunities, and areas that need attention."
      },
      {
        icon: "cloud",
        title: "Data Management",
        description:
          "Organize business information using suitable databases, cloud platforms, and structured data storage solutions."
      },
      {
        icon: "code",
        title: "Custom Data Solutions",
        description:
          "Develop tailored data processing scripts, reporting tools, and integrations based on your business requirements."
      }
    ],

    process: [
      {
        step: 1,
        title: "Requirement & Data Assessment",
        description:
          "Understand your business objectives, reporting requirements, available data sources, and the key metrics you want to monitor."
      },
      {
        step: 2,
        title: "Data Preparation",
        description:
          "Collect, clean, organize, and transform the available data into a consistent and analysis-ready format."
      },
      {
        step: 3,
        title: "Analysis & Dashboard Development",
        description:
          "Analyze the prepared data and develop meaningful reports, visualizations, and dashboards around your business goals."
      },
      {
        step: 4,
        title: "Delivery & Ongoing Support",
        description:
          "Deliver the completed reporting solution, explain how to use it, and provide updates or improvements as required."
      }
    ],

    benefits: [
      "Better visibility into business performance",
      "Data-driven business decision-making",
      "Clear and interactive performance dashboards",
      "Reduced manual reporting effort",
      "Improved data organization and quality",
      "Identification of business trends and opportunities",
      "Centralized reporting across multiple data sources",
      "Scalable analytics solutions for growing businesses"
    ],

    cta: {
      heading: "Make Your Business Data Work Smarter",
      subtext:
        "From business reports to interactive dashboards, COREHEX Solutions helps you turn scattered data into useful business insights. Let's discuss your data analytics requirements."
    }
  },

  // ─── Bussiness Intelligence ──────────────────────────────────────────────────


  "business-intelligence": {
    slug: "business-intelligence",
    title: "Business Intelligence",
    tagline: "Transform Business Data Into Actionable Insights.",
    description:
      "COREHEX Solutions provides Business Intelligence solutions that help businesses convert data into meaningful insights for better decision-making. We develop interactive dashboards, business reports, KPI monitoring systems, and data visualization solutions to help you understand performance, identify trends, and improve operational efficiency.",

    heroIcon: "chart-dots",
    accentColor: "#0ea5e9",

    features: [
      {
        icon: "chart",
        title: "Business Intelligence Dashboards",
        description:
          "Develop interactive dashboards that provide a clear overview of business performance, operations, sales, and important metrics."
      },
      {
        icon: "activity",
        title: "KPI Monitoring & Tracking",
        description:
          "Monitor key performance indicators through structured reports and visual dashboards to measure progress toward business goals."
      },
      {
        icon: "database",
        title: "Data Integration",
        description:
          "Combine information from spreadsheets, databases, business applications, and multiple data sources into unified reporting solutions."
      },
      {
        icon: "chart-dots",
        title: "Data Visualization",
        description:
          "Present complex business information through easy-to-understand charts, graphs, tables, and visual reports."
      },
      {
        icon: "file",
        title: "Business Reporting",
        description:
          "Create structured management reports covering sales, finance, operations, customer activity, and business performance."
      },
      {
        icon: "refresh",
        title: "Automated Reporting",
        description:
          "Simplify repetitive reporting tasks with automated data refreshes and reporting workflows where supported."
      },
      {
        icon: "layers",
        title: "Performance Analysis",
        description:
          "Compare business results, identify performance gaps, and understand trends to support informed business decisions."
      },
      {
        icon: "cloud",
        title: "BI Solution Integration",
        description:
          "Implement suitable business intelligence tools and connect reporting solutions with your existing business systems."
      }
    ],

    process: [
      {
        step: 1,
        title: "Business Requirement Analysis",
        description:
          "Understand your business objectives, reporting needs, available data sources, and the KPIs required for monitoring performance."
      },
      {
        step: 2,
        title: "Data Collection & Integration",
        description:
          "Gather information from relevant sources, organize datasets, and prepare consistent data for business reporting."
      },
      {
        step: 3,
        title: "Dashboard & Report Development",
        description:
          "Build interactive dashboards, visual reports, and KPI tracking solutions based on your business requirements."
      },
      {
        step: 4,
        title: "Deployment & Support",
        description:
          "Deploy the BI solution, guide your team on its usage, and provide ongoing maintenance and improvements as required."
      }
    ],

    benefits: [
      "Better visibility into overall business performance",
      "Faster and more informed decision-making",
      "Centralized business reporting and dashboards",
      "Improved KPI monitoring and tracking",
      "Reduced manual reporting effort",
      "Clear visualization of business trends",
      "Better understanding of operational performance",
      "Scalable reporting solutions for growing businesses"
    ],

    cta: {
      heading: "Make Smarter Decisions With Business Intelligence",
      subtext:
        "Turn your business information into meaningful insights with interactive dashboards, KPI monitoring, and customized reporting solutions from COREHEX Solutions. Let's discuss your BI requirements."
    }
  },

};

export const getServiceData = (slug: string): ServiceData | null => {
  return servicesData[slug] ?? null;
};

export const getAllServiceSlugs = (): string[] => {
  return Object.keys(servicesData);
};