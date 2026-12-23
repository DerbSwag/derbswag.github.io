const PROJECTS = [
  {
    name: "proxmox-k8s-infra",
    cat: "infra",
    catLabel: "Infra & K8s",
    featured: true,
    tags: ["Proxmox VE", "k3s", "ArgoCD", "Terraform", "Ansible", "Zabbix"],
    en: "Company lab infrastructure — Proxmox VE, k3s Kubernetes, ArgoCD GitOps, Terraform, Ansible, Prometheus/Grafana/Zabbix monitoring, 21 incident reports, and DR plan.",
    th: "โครงสร้างพื้นฐาน Company Lab — Proxmox VE, k3s Kubernetes, ArgoCD GitOps, Terraform, Ansible, Monitoring (Prometheus/Grafana/Zabbix), Incident Reports 21 ฉบับ และแผน DR",
  },
  {
    name: "Devops-fastapi-lab",
    cat: "infra",
    catLabel: "Infra & K8s",
    featured: true,
    tags: ["FastAPI", "Docker", "Helm", "ArgoCD", "Trivy", "GitHub Actions"],
    en: "End-to-end FastAPI DevOps lab — hardened Dockerfile, GHCR CI/CD, Trivy vulnerability scanning, Kubernetes/Helm manifests, and Prometheus/Grafana/Loki observability.",
    th: "แล็บ DevOps ครบวงจรด้วย FastAPI — Hardened Dockerfile, CI/CD ขึ้น GHCR, สแกนช่องโหว่ Trivy, Helm/K8s และระบบ Monitoring ด้วย Prometheus/Grafana/Loki",
  },
  {
    name: "fullstack-docker-compose",
    cat: "fullstack",
    catLabel: "Full-Stack",
    featured: true,
    tags: ["Docker Compose", "React", "Express", "MySQL", "CI/CD"],
    en: "Full-stack CRUD application with React, Express, MySQL, Docker Compose, persistent storage, health checks, and CI validation.",
    th: "เว็บแอป Full-Stack CRUD (React + Express + MySQL) รันด้วย Docker Compose พร้อม persistent storage, health checks และ CI ทดสอบอัตโนมัติ",
  },
  {
    name: "fusion-devsecops-takehome",
    cat: "devsecops",
    catLabel: "DevSecOps",
    featured: true,
    tags: ["DevSecOps", "Trivy", "GitHub Actions", "Python", "Hardening"],
    en: "DevSecOps take-home lab — CI/CD security hardening, Trivy vulnerability scanning, remediation progression (FAIL → PASS), and audit evidence.",
    th: "โปรเจกต์ DevSecOps — เสริมความปลอดภัย CI/CD, สแกน Trivy, แสดงหลักฐานการแก้ช่องโหว่จาก FAIL → PASS พร้อมรายงานตรวจสอบ",
  },
  {
    name: "IT-Automation-Toolkit",
    cat: "itops",
    catLabel: "IT Ops & Systems",
    featured: true,
    tags: ["PowerShell", "GLPI", "Windows", "Inventory", "Gitleaks"],
    en: "Windows IT automation toolkit — PowerShell scripts, automated inventory collection, GLPI agent deployment, and helpdesk diagnostics.",
    th: "ชุดเครื่องมือ Automation สำหรับ Windows IT — สคริปต์ PowerShell เก็บ Inventory, ติดตั้ง GLPI Agent อัตโนมัติ และตรวจสอบปัญหา Helpdesk",
  },
  {
    name: "ollama-coding-lab",
    cat: "ai",
    catLabel: "AI / LLMOps",
    featured: true,
    tags: ["Ollama", "Local LLM", "VS Code", "Cline", "DevSecOps"],
    en: "Local AI coding assistant lab with Ollama, VS Code, Cline, and static-analysis security gates (scheduled weekly scans).",
    th: "แล็บ Local AI Coding Assistant ด้วย Ollama, VS Code และ Cline พร้อมด่านตรวจ Static Analysis Security Gate รายสัปดาห์",
  },
  {
    name: "aws-terraform-lab",
    cat: "infra",
    catLabel: "Infra & K8s",
    featured: false,
    tags: ["AWS", "Terraform", "ALB", "IAM", "CloudWatch"],
    en: "AWS Infrastructure-as-Code lab — VPC, private app network, ALB, IAM, CloudWatch, remote-state pattern, and Terraform CI.",
    th: "แล็บ AWS IaC ด้วย Terraform — VPC, Private Network, ALB, IAM, CloudWatch, Remote State Pattern และ Terraform CI",
  },
  {
    name: "ansible-playbooks",
    cat: "infra",
    catLabel: "Infra & K8s",
    featured: false,
    tags: ["Ansible", "Docker", "Zabbix", "Hardening", "yamllint"],
    en: "Ansible playbooks for hybrid lab automation — Docker, FastAPI, Zabbix Agent 2 role, server hardening, and CI syntax checks.",
    th: "Ansible playbooks สำหรับ Automation — ติดตั้ง Docker, FastAPI, Zabbix Agent 2, Server Hardening พร้อม CI ตรวจ syntax",
  },
  {
    name: "k8s-workforce-ot-portal",
    cat: "infra",
    catLabel: "Infra & K8s",
    featured: false,
    tags: ["k3s", "Kubernetes", "Analytics", "Architecture"],
    en: "Sanitized k3s Workforce Attendance & Executive OT Cost Analytics reference architecture.",
    th: "สถาปัตยกรรมอ้างอิงระบบวิเคราะห์เวลาทำงานและต้นทุน OT ผู้บริหารบน k3s Kubernetes (sanitized)",
  },
  {
    name: "rustdesk-selfhosted-demo",
    cat: "devsecops",
    catLabel: "DevSecOps",
    featured: false,
    tags: ["RustDesk", "Docker Compose", "Firewall", "Security"],
    en: "Sanitized portfolio reference for a Self-Hosted Remote Support Gateway with digest-pinned Docker Compose and default-DROP firewall.",
    th: "ต้นแบบระบบ Remote Support Gateway แบบ Self-Hosted (RustDesk OSS) ที่ pin digest และตั้ง default-DROP firewall",
  },
  {
    name: "openbot-hybrid-ai-benchmark",
    cat: "devsecops",
    catLabel: "DevSecOps",
    featured: false,
    tags: ["Python", "Multi-Agent", "Isolation", "Security Gate"],
    en: "Offline benchmark & evaluator for Local, Cloud, and Hybrid Multi-Agent AI workflows with strict container isolation and review gates.",
    th: "ระบบ Benchmark แบบ Offline สำหรับ Local/Cloud/Hybrid Multi-Agent AI พร้อม container isolation และ exact-HEAD review gate",
  },
  {
    name: "llmops-platform-lab",
    cat: "ai",
    catLabel: "AI / LLMOps",
    featured: false,
    tags: ["FastAPI", "RAG", "pgvector", "Prometheus", "Grafana"],
    en: "Hands-on LLMOps learning lab — LLM gateway, rate limiting, PII filtering, RAG pipeline, and Prometheus/Grafana observability.",
    th: "แล็บ LLMOps — LLM Gateway, Rate Limiting, กรองข้อมูล PII, RAG Pipeline และ Observability ด้วย Prometheus/Grafana",
  },
  {
    name: "devops-assistant-agent",
    cat: "ai",
    catLabel: "AI / LLMOps",
    featured: false,
    tags: ["RAG", "Gemini", "Agent Builder", "Markdown Lint"],
    en: "Historical RAG chatbot prototype built on Google Cloud Agent Builder & Gemini over Terraform, Ansible, and LLMOps docs (retired GCP env).",
    th: "ต้นแบบแชตบอต RAG สำหรับ DevOps บน Google Cloud Agent Builder และ Gemini (GCP environment ปิดแล้ว เก็บไว้เป็นงานศึกษา)",
  },
  {
    name: "mssql-gfs-restore-drill",
    cat: "itops",
    catLabel: "IT Ops & Systems",
    featured: false,
    tags: ["SQL Server", "GFS Backup", "DR", "DBCC CHECKDB"],
    en: "Automated 3-2-1 SQL Server GFS backup rotation and weekly sandbox restore drill (DBCC CHECKDB) reference.",
    th: "ต้นแบบระบบสำรองข้อมูล SQL Server แบบ 3-2-1 GFS Rotation พร้อมซ้อมกู้คืนรายสัปดาห์อัตโนมัติ (DBCC CHECKDB)",
  },
  {
    name: "webrtc-cctv-vms-gateway",
    cat: "itops",
    catLabel: "IT Ops & Systems",
    featured: false,
    tags: ["WebRTC", "go2rtc", "Nginx", "Python", "Debian LXC"],
    en: "Role-based WebRTC multi-camera VMS streaming gateway using go2rtc, Python auth service, and Nginx in a lightweight Debian LXC.",
    th: "ระบบ WebRTC VMS Streaming Gateway รองรับหลายกล้อง (go2rtc + Python Auth + Nginx) บน Debian LXC ขนาดเล็ก",
  },
  {
    name: "linux-system-admin-training",
    cat: "itops",
    catLabel: "IT Ops & Systems",
    featured: false,
    tags: ["Linux", "Bash", "Nginx", "Docker", "ShellCheck"],
    en: "30-day hands-on Linux System Administrator training curriculum for IT interns covering troubleshooting, Bash, Nginx, and Docker.",
    th: "หลักสูตรฝึก Linux System Admin 30 วันสำหรับ IT Intern — ตั้งแต่ดูแลระบบ, Troubleshooting, Bash, Nginx ไปจนถึง Docker",
  },
];

const I18N = {
  en: {
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.skills": "Skills",
    "nav.contact": "Contact",
    "hero.status": "Open to Junior Cloud / DevOps Engineer roles",
    "hero.role": "IT / System Infrastructure Engineer · Chonburi, Thailand",
    "hero.desc": "Hands-on IT engineer supporting manufacturing infrastructure and 100+ users across networking, monitoring, automation, and incident response — building public-safe Cloud, Kubernetes, DevSecOps, and AI/LLMOps labs.",
    "hero.ctaProjects": "Explore Projects",
    "hero.ctaEmail": "Email Me",
    "metrics.onboarding": "Endpoint onboarding per device via scripted automation",
    "metrics.etl": "Weekly OT/HR ETL report via Python automation",
    "metrics.users": "Manufacturing users & plant systems supported daily",
    "metrics.repos": "Public repositories with green CI & security scans",
    "metrics.note": "* Timing figures reflect approximate internal operational estimates; public repositories provide sanitized demo equivalents.",
    "projects.eyebrow": "// PORTFOLIO REPOSITORIES",
    "projects.title": "Selected Labs & Engineering Projects",
    "projects.desc": "Every lab is sanitized, documented with runbooks or architecture notes, and verified with automated CI where applicable.",
    "filter.all": "All (16)",
    "filter.infra": "Infra & K8s",
    "filter.devsecops": "DevSecOps",
    "filter.ai": "AI / LLMOps",
    "filter.itops": "IT Ops & Systems",
    "filter.fullstack": "Full-Stack",
    "exp.eyebrow": "// PRODUCTION EXPERIENCE",
    "exp.title": "Work History",
    "exp.loc": "Chonburi, Thailand",
    "exp.job1.title": "IT Support — Scope: IT/System Infrastructure Operations",
    "exp.job1.bullets": [
      "Maintained FortiGate firewall, VLAN segmentation, SSL VPN, NAT, and network troubleshooting for a 100+ user manufacturing plant.",
      "Supported Windows/Linux servers, factory systems, endpoints, printers, CCTV, and daily user operations.",
      "Deployed Zabbix v7 monitoring for servers, Kubernetes nodes, Windows hosts, and CCTV/SNMP devices.",
      "Automated recurring operational workflows with Python, PowerShell, and Batch, including Zabbix Agent deployment.",
      "Authored SOPs, runbooks, handover guides, and incident documentation; managed backups and restore checks.",
    ],
    "exp.job2.title": "IT Infrastructure Support Engineer",
    "exp.job2.bullets": [
      "Administered MikroTik routing, VLAN segmentation, and QNAP NAS storage operations.",
      "Managed GLPI helpdesk, remote support, endpoint provisioning, and user troubleshooting.",
      "Maintained company website, SEO updates, and Google Business Profile.",
    ],
    "skills.eyebrow": "// TECHNICAL STACK",
    "skills.title": "Skills & Tooling",
    "skills.prod.title": "Production Operations",
    "skills.devops.title": "Cloud, Containers & DevOps Labs",
    "skills.obs.title": "Observability, Security & Automation",
    "edu.title": "Education",
    "edu.degree": "Diploma — Digital Business Technology",
    "cert.title": "Courses & Certificates",
    "contact.eyebrow": "// GET IN TOUCH",
    "contact.title": "Let’s Build Reliable Systems Together",
    "contact.desc": "Available for Junior Cloud Engineer, DevOps Engineer, and System Infrastructure opportunities in Thailand or remote.",
  },
  th: {
    "nav.projects": "โปรเจกต์",
    "nav.experience": "ประสบการณ์",
    "nav.skills": "ทักษะ",
    "nav.contact": "ติดต่อ",
    "hero.status": "เปิดรับโอกาสตำแหน่ง Junior Cloud / DevOps Engineer",
    "hero.role": "IT / System Infrastructure Engineer · ชลบุรี, ประเทศไทย",
    "hero.desc": "วิศวกรไอทีที่ดูแลโครงสร้างพื้นฐานโรงงานและผู้ใช้งานกว่า 100 คน ครอบคลุม Network, Monitoring, Automation และ Incident Response — พร้อมสร้างแล็บ Cloud, Kubernetes, DevSecOps และ AI/LLMOps แบบเปิดเผยได้อย่างปลอดภัย",
    "hero.ctaProjects": "ดูโปรเจกต์ทั้งหมด",
    "hero.ctaEmail": "ส่งอีเมลติดต่อ",
    "metrics.onboarding": "ลดเวลาเตรียมเครื่องพนักงานใหม่ต่อเครื่องด้วยสคริปต์อัตโนมัติ",
    "metrics.etl": "ลดเวลารายงาน OT/HR รายสัปดาห์ด้วย Python ETL",
    "metrics.users": "จำนวนผู้ใช้งานและระบบโรงงานที่ดูแลจริงทุกวัน",
    "metrics.repos": "Public repositories ที่ผ่าน CI และ security scan สีเขียว",
    "metrics.note": "* ตัวเลขเวลาเป็นการประมาณการจากงานภายใน ส่วน public repository เป็นตัวอย่างที่ sanitize ข้อมูลแล้ว",
    "projects.eyebrow": "// PORTFOLIO REPOSITORIES",
    "projects.title": "แล็บและโปรเจกต์เด่น",
    "projects.desc": "ทุกโปรเจกต์ผ่านการ sanitize ข้อมูล มีเอกสาร Runbook หรือแผนภาพสถาปัตยกรรม และตรวจสอบด้วย CI อัตโนมัติ",
    "filter.all": "ทั้งหมด (16)",
    "filter.infra": "Infra & K8s",
    "filter.devsecops": "DevSecOps",
    "filter.ai": "AI / LLMOps",
    "filter.itops": "IT Ops & Systems",
    "filter.fullstack": "Full-Stack",
    "exp.eyebrow": "// PRODUCTION EXPERIENCE",
    "exp.title": "ประสบการณ์ทำงาน",
    "exp.loc": "ชลบุรี, ประเทศไทย",
    "exp.job1.title": "IT Support — ขอบเขตงาน: IT/System Infrastructure Operations",
    "exp.job1.bullets": [
      "ดูแล FortiGate firewall, VLAN segmentation, SSL VPN, NAT และแก้ไขปัญหาเครือข่ายในโรงงานที่มีผู้ใช้ 100+ คน",
      "ดูแล Windows/Linux Server, ระบบโรงงาน, เครื่องพนักงาน, Printer, CCTV และซัพพอร์ตผู้ใช้ประจำวัน",
      "ติดตั้งและดูแล Zabbix v7 Monitoring สำหรับ Server, Kubernetes nodes, Windows hosts และ CCTV/SNMP",
      "ทำ Automation งานที่ทำซ้ำด้วย Python, PowerShell และ Batch รวมถึงการ deploy Zabbix Agent",
      "จัดทำ SOP, Runbook, เอกสารส่งมอบงาน, Incident Report และดูแลระบบ Backup พร้อมตรวจ restore check",
    ],
    "exp.job2.title": "IT Infrastructure Support Engineer",
    "exp.job2.bullets": [
      "ดูแลเครือข่าย MikroTik, การแบ่ง VLAN และระบบจัดเก็บข้อมูล QNAP NAS",
      "บริหารจัดการ GLPI Helpdesk, Remote Support และแก้ไขปัญหาให้ผู้ใช้งาน",
      "ดูแลเว็บไซต์บริษัท งาน SEO และ Google Business Profile",
    ],
    "skills.eyebrow": "// TECHNICAL STACK",
    "skills.title": "ทักษะและเครื่องมือ",
    "skills.prod.title": "งานปฏิบัติการจริง (Production)",
    "skills.devops.title": "Cloud, Containers & DevOps Labs",
    "skills.obs.title": "Observability, Security & Automation",
    "edu.title": "การศึกษา",
    "edu.degree": "ประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.) — เทคโนโลยีธุรกิจดิจิทัล",
    "cert.title": "คอร์สเรียนและใบรับรอง",
    "contact.eyebrow": "// GET IN TOUCH",
    "contact.title": "พร้อมร่วมสร้างระบบที่เสถียรและปลอดภัย",
    "contact.desc": "ยินดีพูดคุยสำหรับโอกาสตำแหน่ง Junior Cloud Engineer, DevOps Engineer และ System Infrastructure ทั้งในประเทศไทยและ Remote",
  },
};

let currentLang = localStorage.getItem("portfolio_lang") === "th" ? "th" : "en";
let currentFilter = "all";

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const filtered = currentFilter === "all"
    ? PROJECTS
    : PROJECTS.filter((p) => p.cat === currentFilter);

  grid.innerHTML = filtered.map((p) => {
    const pinnedBadge = p.featured
      ? `<span class="pinned-tag">${currentLang === "th" ? "แนะนำ" : "Pinned"}</span>`
      : "";
    const tags = p.tags.map((t) => `<span>${t}</span>`).join("");
    return `
      <article class="project-card${p.featured ? " featured" : ""}">
        <div class="project-top">
          <span class="project-cat">${p.catLabel}</span>
          ${pinnedBadge}
        </div>
        <h3 class="project-title">
          <a href="https://github.com/DerbSwag/${p.name}" target="_blank" rel="noopener noreferrer">${p.name} ↗</a>
        </h3>
        <p class="project-desc">${p[currentLang]}</p>
        <div class="tag-cloud">${tags}</div>
      </article>
    `;
  }).join("");
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("portfolio_lang", lang);
  document.documentElement.lang = lang;

  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-list]").forEach((el) => {
    const key = el.dataset.i18nList;
    if (Array.isArray(dict[key])) {
      el.innerHTML = dict[key].map((item) => `<li>${item}</li>`).join("");
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  renderProjects();
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.toggle("active", b === btn);
    });
    renderProjects();
  });
});

applyLanguage(currentLang);
