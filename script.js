const PROJECTS = [
  {
    name: "proxmox-k8s-infra",
    cat: "infra",
    catLabel: "Infra & K8s",
    featured: true,
    tags: ["Proxmox VE", "k3s", "ArgoCD", "Terraform", "Ansible", "Zabbix"],
    links: [
      { label: "Architecture", url: "https://github.com/DerbSwag/proxmox-k8s-infra/blob/main/docs/architecture.md" },
      { label: "DR Plan", url: "https://github.com/DerbSwag/proxmox-k8s-infra/blob/main/docs/disaster-recovery.md" },
      { label: "Runbooks", url: "https://github.com/DerbSwag/proxmox-k8s-infra/tree/main/docs/runbooks" },
    ],
    en: "Sanitized infrastructure lab reference — Proxmox VE, k3s Kubernetes, ArgoCD GitOps, Terraform, Ansible, Prometheus/Grafana/Zabbix monitoring, 21 incident reports, and DR plan.",
    th: "เอกสารอ้างอิงแล็บโครงสร้างพื้นฐานที่ปรับให้เปิดเผยได้อย่างปลอดภัย — Proxmox VE, k3s Kubernetes, ArgoCD GitOps, Terraform, Ansible, Monitoring (Prometheus/Grafana/Zabbix), Incident Reports 21 ฉบับ และแผน DR",
  },
  {
    name: "Devops-fastapi-lab",
    cat: "infra",
    catLabel: "Infra & K8s",
    featured: true,
    tags: ["FastAPI", "Docker", "Helm", "ArgoCD", "Trivy", "GitHub Actions"],
    links: [
      { label: "CI Workflow", url: "https://github.com/DerbSwag/Devops-fastapi-lab/blob/main/.github/workflows/ci.yml" },
      { label: "Tests", url: "https://github.com/DerbSwag/Devops-fastapi-lab/tree/main/tests" },
      { label: "Runbook", url: "https://github.com/DerbSwag/Devops-fastapi-lab/blob/main/RUNBOOK.md" },
    ],
    en: "End-to-end FastAPI DevOps lab — hardened non-root Dockerfile, GHCR CI/CD, Trivy vulnerability scanning, Kubernetes/Helm manifests, and Prometheus/Grafana/Loki observability.",
    th: "แล็บ DevOps ด้วย FastAPI — Hardened non-root Dockerfile, CI/CD ขึ้น GHCR, สแกนช่องโหว่ Trivy, Helm/K8s และระบบ Monitoring ด้วย Prometheus/Grafana/Loki",
  },
  {
    name: "fullstack-docker-compose",
    cat: "fullstack",
    catLabel: "Full-Stack",
    featured: true,
    tags: ["Docker Compose", "React", "Express", "MySQL", "Playwright"],
    links: [
      { label: "CI Validation", url: "https://github.com/DerbSwag/fullstack-docker-compose/blob/main/docs/PR_CI_VALIDATION.md" },
    ],
    en: "Local Docker Compose lab with React, Express, and real MySQL CRUD, persistent storage, health checks, and Playwright E2E outage/recovery checks. Not an active cloud deployment.",
    th: "แล็บ Docker Compose ในเครื่อง (React + Express + MySQL) พร้อม persistent storage, health checks และ Playwright E2E ทดสอบสถานการณ์ DB ล่มและกู้คืน",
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
    en: "Local AI coding assistant lab with Ollama, VS Code, Cline, and static-analysis security gates with scheduled weekly scans.",
    th: "แล็บ Local AI Coding Assistant ด้วย Ollama, VS Code และ Cline พร้อมด่านตรวจ Static Analysis Security Gate รายสัปดาห์",
  },
  {
    name: "aws-terraform-lab",
    cat: "infra",
    catLabel: "Infra & K8s",
    featured: false,
    tags: ["AWS", "Terraform", "ALB", "IAM", "CloudWatch"],
    en: "AWS Terraform lab with private EC2, ALB, SSM and CloudWatch; locally validated with mocked plans. Live AWS deployment pending.",
    th: "แล็บ AWS Terraform: EC2 ใน private subnet, ALB, SSM และ CloudWatch ผ่านการตรวจในเครื่องด้วย mocked plans; ยังไม่ได้ตรวจสอบการ deploy บน AWS จริง",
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
    en: "Reference architecture for a k3s Workforce Attendance & Executive OT Cost Analytics portal using public-safe sample data.",
    th: "สถาปัตยกรรมอ้างอิงระบบวิเคราะห์เวลาทำงานและต้นทุน OT ผู้บริหารบน k3s Kubernetes โดยใช้ข้อมูลตัวอย่างที่เปิดเผยได้อย่างปลอดภัย",
  },
  {
    name: "cctv-storage-expansion-truenas-iscsi",
    cat: "itops",
    catLabel: "IT Ops & Systems",
    featured: false,
    tags: ["TrueNAS", "Hyper-V", "ZFS", "iSCSI", "FortiGate"],
    en: "Lab case study expanding CCTV/NVR storage using TrueNAS, Hyper-V, ZFS, iSCSI, and FortiGate inter-VLAN routing (1.62 TB lab result).",
    th: "กรณีศึกษาแล็บขยายพื้นที่เก็บ CCTV/NVR ด้วย TrueNAS, Hyper-V, ZFS, iSCSI และ FortiGate inter-VLAN routing (ผลทดสอบแล็บ 1.62 TB)",
  },
  {
    name: "rustdesk-selfhosted-demo",
    cat: "devsecops",
    catLabel: "DevSecOps",
    featured: false,
    tags: ["RustDesk", "Docker Compose", "Firewall", "Security"],
    en: "Portfolio reference for a Self-Hosted Remote Support Gateway with digest-pinned Docker Compose and default-DROP hypervisor firewall.",
    th: "ต้นแบบระบบ Remote Support Gateway แบบ Self-Hosted (RustDesk OSS) ที่ pin digest และตั้ง default-DROP firewall",
  },
  {
    name: "openbot-hybrid-ai-benchmark",
    cat: "devsecops",
    catLabel: "DevSecOps",
    featured: false,
    tags: ["Python", "Offline Evaluator", "Isolation", "Review Gate"],
    en: "Offline evaluator for synthetic local/cloud/hybrid benchmark records, with isolated container validation and exact-HEAD review gates. Live agent execution is outside the current validated scope.",
    th: "ตัวประเมินแบบ Offline สำหรับข้อมูล benchmark จำลอง (local/cloud/hybrid) พร้อม container isolation และ exact-HEAD review gate (ยังไม่รวมการรัน agent จริง)",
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
    tags: ["RAG", "Gemini", "Agent Builder", "Historical"],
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
    en: "30-day Linux System Administrator training curriculum draft for IT interns; VM runtime and beginner walkthrough validation pending.",
    th: "ร่างหลักสูตรฝึก Linux System Admin 30 วันสำหรับ IT Intern; อยู่ระหว่างรอทดสอบจริงบน VM และตรวจเส้นทางผู้เรียนเริ่มต้น",
  },
  {
    name: "factory_demo",
    cat: "fullstack",
    catLabel: "Full-Stack",
    featured: false,
    tags: ["Python", "Tkinter", "pytest", "Mock Data"],
    en: "Mock-data Python/Tkinter attendance & OT calculation demo with 12 unit tests. Illustrates related logic only — excludes the original internal ETL.",
    th: "เดโมระบบลงเวลาและคำนวณ OT ด้วย Python/Tkinter ใช้ข้อมูลจำลองพร้อม unit tests 12 เคส (แสดงตรรกะที่เกี่ยวข้อง ไม่ใช่โค้ด ETL ต้นฉบับ)",
  },
];

const I18N = {
  en: {
    "nav.skip": "Skip to content",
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
    "metrics.repos": "Public repositories on GitHub (as of Dec 2026)",
    "metrics.note": "* Approximate internal estimates. Public demos illustrate related implementations; original company data, timing records, and the ETL implementation are not published.",
    "metrics.link": "Impact & scope ↗",
    "projects.eyebrow": "// PORTFOLIO REPOSITORIES",
    "projects.title": "Selected Labs & Engineering Projects",
    "projects.desc": "Projects include documentation and public-safe data, with automated CI checks where applicable.",
    "filter.all": "All",
    "filter.infra": "Infra & K8s",
    "filter.devsecops": "DevSecOps",
    "filter.ai": "AI / LLMOps",
    "filter.itops": "IT Ops & Systems",
    "filter.fullstack": "Full-Stack",
    "featured": "Featured",
    "status.showing": (n, total) => `Showing ${n} of ${total} highlighted repositories`,
    "exp.eyebrow": "// PRODUCTION EXPERIENCE",
    "exp.title": "Work History",
    "exp.job1.loc": "Chonburi, Thailand",
    "exp.job2.loc": "Thailand",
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
    "edu.degree": "Higher Vocational Diploma — Digital Business Technology",
    "cert.title": "Courses & Certificates",
    "contact.eyebrow": "// GET IN TOUCH",
    "contact.title": "Let’s Build Reliable Systems Together",
    "contact.desc": "Available for Junior Cloud Engineer, DevOps Engineer, or System Infrastructure Engineer roles in Thailand or remote.",
  },
  th: {
    "nav.skip": "ข้ามไปยังเนื้อหาหลัก",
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
    "metrics.repos": "Public repositories บน GitHub (ณ ธ.ค. 2026)",
    "metrics.note": "* ตัวเลขเวลาเป็นการประมาณการจากงานภายใน เดโมสาธารณะแสดงแนวทางที่เกี่ยวข้องเท่านั้น และไม่ได้เผยแพร่ข้อมูลบริษัท บันทึกเวลาจริง หรือโค้ด ETL ต้นฉบับ",
    "metrics.link": "ขอบเขตและหลักฐาน ↗",
    "projects.eyebrow": "// PORTFOLIO REPOSITORIES",
    "projects.title": "แล็บและโปรเจกต์เด่น",
    "projects.desc": "โปรเจกต์มีเอกสารประกอบและใช้ข้อมูลที่เปิดเผยได้อย่างปลอดภัย โดยมีการตรวจสอบด้วย CI อัตโนมัติในโปรเจกต์ที่เกี่ยวข้อง",
    "filter.all": "ทั้งหมด",
    "filter.infra": "Infra & K8s",
    "filter.devsecops": "DevSecOps",
    "filter.ai": "AI / LLMOps",
    "filter.itops": "IT Ops & Systems",
    "filter.fullstack": "Full-Stack",
    "featured": "แนะนำ",
    "status.showing": (n, total) => `แสดง ${n} จาก ${total} โปรเจกต์เด่น`,
    "exp.eyebrow": "// PRODUCTION EXPERIENCE",
    "exp.title": "ประสบการณ์ทำงาน",
    "exp.job1.loc": "ชลบุรี, ประเทศไทย",
    "exp.job2.loc": "ประเทศไทย",
    "exp.job1.title": "IT Support — ขอบเขตงาน: IT/System Infrastructure Operations",
    "exp.job1.bullets": [
      "ดูแล FortiGate firewall, VLAN segmentation, SSL VPN, NAT และแก้ไขปัญหาเครือข่ายในโรงงานที่มีผู้ใช้ 100+ คน",
      "ดูแล Windows/Linux Server, ระบบโรงงาน, เครื่องพนักงาน, Printer, CCTV และซัพพอร์ตผู้ใช้ประจำวัน",
      "ติดตั้งและดูแล Zabbix v7 Monitoring สำหรับ Server, Kubernetes nodes, Windows hosts และ CCTV/SNMP",
      "ทำ Automation งานที่ทำซ้ำด้วย Python, PowerShell และ Batch รวมถึงการ deploy Zabbix Agent",
      "จัดทำ SOP, Runbook, เอกสารส่งมอบงาน, Incident Report และดูแลระบบ Backup พร้อมตรวจสอบการกู้คืนข้อมูล",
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
    "contact.desc": "ยินดีพูดคุยสำหรับโอกาสตำแหน่ง Junior Cloud Engineer, DevOps Engineer หรือ System Infrastructure Engineer ทั้งในประเทศไทยและ Remote",
  },
};

function readStoredLang() {
  try {
    return window.localStorage.getItem("portfolio_lang") === "th" ? "th" : "en";
  } catch {
    return "en";
  }
}

function writeStoredLang(lang) {
  try {
    window.localStorage.setItem("portfolio_lang", lang);
  } catch {
    // Ignore storage denial (private browsing / restricted iframes)
  }
}

let currentLang = readStoredLang();
let currentFilter = "all";

function createProjectCard(project) {
  const article = document.createElement("article");
  article.className = project.featured ? "project-card featured" : "project-card";

  const top = document.createElement("div");
  top.className = "project-top";

  const cat = document.createElement("span");
  cat.className = "project-cat";
  cat.textContent = project.catLabel;
  top.appendChild(cat);

  if (project.featured) {
    const badge = document.createElement("span");
    badge.className = "pinned-tag";
    badge.textContent = I18N[currentLang].featured;
    top.appendChild(badge);
  }
  article.appendChild(top);

  const h3 = document.createElement("h3");
  h3.className = "project-title";
  const titleLink = document.createElement("a");
  titleLink.href = `https://github.com/DerbSwag/${project.name}`;
  titleLink.target = "_blank";
  titleLink.rel = "noopener noreferrer";
  titleLink.textContent = `${project.name} ↗`;
  h3.appendChild(titleLink);
  article.appendChild(h3);

  const desc = document.createElement("p");
  desc.className = "project-desc";
  desc.textContent = project[currentLang];
  article.appendChild(desc);

  if (Array.isArray(project.links) && project.links.length > 0) {
    const linksWrap = document.createElement("div");
    linksWrap.className = "evidence-links";
    project.links.forEach((item) => {
      const a = document.createElement("a");
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = `${item.label} ↗`;
      linksWrap.appendChild(a);
    });
    article.appendChild(linksWrap);
  }

  const tagCloud = document.createElement("div");
  tagCloud.className = "tag-cloud";
  project.tags.forEach((tagText) => {
    const span = document.createElement("span");
    span.textContent = tagText;
    tagCloud.appendChild(span);
  });
  article.appendChild(tagCloud);

  return article;
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const status = document.getElementById("projects-status");
  const filtered = currentFilter === "all"
    ? PROJECTS
    : PROJECTS.filter((p) => p.cat === currentFilter);

  grid.replaceChildren(...filtered.map(createProjectCard));
  if (status) {
    status.textContent = I18N[currentLang]["status.showing"](filtered.length, PROJECTS.length);
  }
}

function updateAllButtonLabel() {
  const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
  if (allBtn) {
    allBtn.textContent = `${I18N[currentLang]["filter.all"]} (${PROJECTS.length})`;
  }
}

function applyLanguage(lang) {
  currentLang = lang === "th" ? "th" : "en";
  writeStoredLang(currentLang);
  document.documentElement.lang = currentLang;

  const dict = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (typeof dict[key] === "string") el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-list]").forEach((el) => {
    const key = el.dataset.i18nList;
    if (Array.isArray(dict[key])) {
      const items = dict[key].map((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        return li;
      });
      el.replaceChildren(...items);
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.dataset.lang === currentLang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  updateAllButtonLabel();
  renderProjects();
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-pressed", String(isActive));
    });
    renderProjects();
  });
});

applyLanguage(currentLang);
