import React, { useEffect, useState } from "react";

const pages = [
  { id: "profile", label: "Profile" },
  { id: "career", label: "Career" },
  { id: "qualifications", label: "Qualifications" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const skills = [
  "Customer and stakeholder management, with excellent communication skills",
  "Pragmatic product delivery across the full software development life cycle, using AI-assisted development",
  "Hands-on project, department and man management. Prince2 Practitioner certified.",
  "Software development, testing leadership and governance",
  "Analysis and resolution of technical and political problems",
  "Project planning, resourcing and delivery coordination",
];

const achievements = [
  "Championed and implemented Agile and Lean approaches to reduce costs, improve customer satisfaction and productivity, and accelerate time to market.",
  "Selected for Bibliotheca CEO's Accelerator Programme, a management fast-track and development programme for a small group of senior managers.",
  "Reduced staff turnover after taking over the Development and QA department, bringing projects back on schedule and reducing defects.",
  "Led successful integration of teams and product lines across mergers and acquisitions, enhancing the product range while significantly reducing costs.",
  "Consistently delivered a broad portfolio of Agile software projects on time and to budget.",
];

const roles = [
  {
    company: "Bet365",
    descriptor: "Sports Betting & Gaming App",
    department: "Software Development",
    category: "Engineering leadership",
    positions: [
      "Software Development Team Leader",
    ],
    highlights: [
      "Lead a cross-functional engineering team delivering customer-facing web applications using React, backend APIs using Go/Golang, and iOS, Android and React Native mobile applications.",
      "Own line management, sprint execution and delivery governance while partnering closely with Product, QA and senior stakeholders.",
      "Day-to-day line management for a team of 12 software engineers, including structured 1:1s, performance reviews, career development plans, hiring and onboarding.",
      "Build high-trust, high-retention teams through clear management, coaching and individual career planning.",
      "Own sprint planning, backlog refinement, bug triage, capacity planning and release coordination using Jira.",
      "Track delivery metrics and KPIs to improve predictability across key product milestones.",
      "Partner with Product and QA to balance feature delivery with technical debt reduction, risk management, incident management and CI/CD standards.",
      "Maintain release quality across web and app-store lifecycles.",
      "Act as a bridge between commercial stakeholders and engineering, managing scope and timeline expectations.",
      "Drive continuous improvement and pragmatically adopt AI-assisted development workflows to lift team productivity.",
    ],
  },
  {
    company: "Bibliotheca (3M)",
    descriptor: "Systems integrator",
    department: "Corporate Technology & Digital Department",
    category: "Product & technology leadership",
    positions: [
      "Product & Technology Manager & Agile Project Manager",
      "Cloud Operations Manager & QA Manager",
      "Software Development & QA Manager",
    ],
    highlights: [
      "Direct man-management responsibility for 20+ permanent and contract developers, engineers, testers and team leaders across different countries. Delivered B2B and B2C solutions for Marks and Spencer, BT, NHS, Tesco, Gist, Aldi, Honda, universities, schools and county councils.",
      "Qualified Scrum Master, coaching and leading teams to deliver sprints on schedule, on budget and to agreed quality standards.",
      "Led the Product & Technology cost centre and owned the department budget. Managed customer and internal NPD projects across web, cloud, desktop and mobile applications.",
      "Delivered primarily on the Microsoft technology stack, web, iOS and Android, as well as Java, C and C++ applications on Linux.",
      "Managed automated conveyor-system projects: high-value, low-volume bespoke capital equipment combining complex mechanical, electronic and software components.",
      "Seconded as Cloud Operations Manager for the 3M ebooks Azure IaaS solution, with a 60-server Windows and Linux infrastructure serving web, iOS and Android applications.",
      "Ensured the offshore DevOps team delivered, monitored and maintained a robust, highly available SaaS system.",
      "Governed product releases, including beta testing and approvals, and chaired supplier performance reviews using a balanced scorecard.",
      "Delivered internal and external work using Agile, Waterfall and Stage-Gate methodologies to suit customer and project requirements.",
      "Defined and implemented R&D and QA best practice across hardware and software products; owned internal QMS and ISO 9001 R&D processes.",
      "Promoted continuous improvement and learning, and provided leadership on software, R&D, project management, testing and QA.",
      "Served on the management team responsible for day-to-day company operations, reporting directly to the CTO.",
      "Defined test strategy and led testing at all levels, from unit testing to customer acceptance, using tools including TFS, MTM and Jira. Successfully introduced automated testing to support Agile adoption.",
      "Managed development, integration and testing of card, contactless, chip-and-PIN, e-payment, coin and note solutions in multiple countries for services including council tax and parking.",
      "Introduced and managed an apprenticeship scheme.",
      "Negotiated MSAs, SOWs, SLAs and other contracts with third-party IT services, staffing and software suppliers.",
      "Implemented training in technologies including C# .NET, ASP.NET MVC and SQL Server, supporting technical capability and Microsoft Gold Certified Partner status.",
      "Delivered systems that let council and academic libraries open to the public without on-site staff, automatically controlling and monitoring building access, kiosks, lighting, alarms and public announcements.",
      "Managed dynamic plans that aligned current and upcoming work with available resource and kept the business regularly informed.",
      "Served on GDPR and QMS steering committees and owned product-quality investigations, ensuring high-priority and recurring issues had clear owners and recovery plans.",
    ],
  },
  {
    company: "Intellident (Linpac)",
    descriptor: "RFID / IoT systems integrator, project management & consultancy",
    department: "Retail Supply Chain Department",
    category: "RFID, IoT & supply chain",
    positions: [
      "Software Development & Test Manager",
      "Senior Projects Manager",
    ],
    highlights: [
      "Customer-facing role working with senior managers reporting directly to board level for clients including British Telecom and Marks and Spencer.",
      "Provided project management, consultancy and software to blue-chip companies to improve supply-chain stock accuracy and logistics from manufacturing through distribution and into retail stores.",
      "Planned and managed software development, technology and IT systems.",
      "Managed the design and development of asset-tracking software for Aldi, M&S and Co-operative Food warehouses, supporting thousands of users across thousands of sites.",
      "Managed delivery of a web portal for customer revenue and equipment-use reporting, remote software configuration and upgrades, and service calls to the support desk.",
      "Coordinated the many interdependent elements of systems-integration projects critical to successful delivery.",
      "Developed project plans and resource requirements, brought innovations from prototype to market, coordinated internal and external resources, and supervised multidisciplinary teams installing and commissioning systems.",
    ],
  },
  {
    company: "Celestica (ICL/Fujitsu)",
    descriptor: "Electronics manufacturing services",
    department: "Corporate Technology Department",
    category: "Business systems & technology",
    positions: [
      "Business Systems Analyst, Software / IT Project Manager & Intranet / Web Developer",
    ],
    highlights: [
      "Project-managed global deployments of new technology and IT systems using PRINCE2 methodologies.",
      "Created and managed business-systems strategy to align corporate technology with new target markets in medical, aerospace and automotive.",
      "Created and supported company intranet pages, analysed business processes and established their tactical fit with IT solutions.",
      "Coordinated IT-system testing and trials supporting Lean, Kanban and JIT manufacturing processes.",
      "Managed system evaluation from tender through selection, advised on resource allocation, defined boundaries and communications between strategic IT systems, and coordinated software-development schedules with external engineers.",
    ],
  },
  {
    company: "NNC (GEC Marconi & BNFL)",
    descriptor: "Nuclear consultancy & project management",
    department: "International Fusion and Irradiated Fuel Route departments",
    category: "Project consultancy",
    positions: ["Graduate Consultant"],
    highlights: [
      "Worked as a project manager on a range of nuclear engineering projects.",
    ],
  },
];

const education = [
  {
    school: "Manchester Metropolitan University",
    note: "AMBA accreditation",
    qualification: "MBA",
    detail: "Studied part-time while working full-time.",
  },
  {
    school: "Loughborough University",
    qualification: "Computer Integrated Manufacturing MSc",
    detail: "Distinction · Studied part-time while working full-time.",
  },
  {
    school: "Manchester University / UMIST",
    qualification: "Mechanical Engineering BEng (Hons)",
    detail: "2:1",
  },
  {
    school: "Calday Grange Grammar School",
    qualification: "A-levels and GCSEs",
    detail:
      "A-levels: Maths (B), Physics (C), Design Technology (C). GCSEs: 9 A, 1 B, 1 C; English Oral Communication Grade One.",
  },
];

const certifications = [
  "Meta - Advanced React Developer",
  "Google AI Professional",
  "Microsoft Certified Professional / Microsoft Specialist — Programming in HTML5 with JavaScript and CSS3",
  "Professional Scrum Master",
  "PRINCE2 Project Management Foundation & Practitioner",
  "Microsoft Certified Professional — SQL Server",
  "ISTQB / ISQI Certified Software Test Manager — Advanced Level",
  "ISTQB / ISQI Certified Agile Software Tester",
  "ISTQB / ISEB BCS Certified Tester",
  "ASQ Certified Six Sigma Black Belt",
  "Microsoft Technology Associate — Security Fundamentals",
  "Microsoft Technology Associate — Windows Server Administration",
  "Linux Foundation — Introduction to Linux",
  "IMechE Chartered Engineer",
];

function routeFor(pathname) {
  const match = pathname.replace(/\/+$/, "").split("/").pop();
  return pages.some((page) => page.id === match) ? match : "profile";
}

function App() {
  const [page, setPage] = useState(() => routeFor(window.location.pathname));
  const [showIdentity, setShowIdentity] = useState(true);

  useEffect(() => {
    const handlePopState = () => setPage(routeFor(window.location.pathname));
    let previousY = window.scrollY;
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        if (currentY < 48) {
          setShowIdentity(true);
        } else if (currentY > previousY + 8) {
          setShowIdentity(false);
        } else if (currentY < previousY - 16) {
          setShowIdentity(true);
        }
        previousY = currentY;
        ticking = false;
      });
    };
    window.addEventListener("popstate", handlePopState);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navigate = (event, id) => {
    event.preventDefault();
    if (page !== id) {
      window.history.pushState({}, "", `/${id}`);
      setPage(id);
      window.scrollTo({ top: 0, behavior: "smooth" });
      setShowIdentity(true);
    }
  };

  return (
    <div className="site-shell">
      <header className={`site-header ${showIdentity ? "" : "is-condensed"}`}>
        <div className="header-inner">
          <a
            className="identity"
            href="/profile"
            onClick={(event) => navigate(event, "profile")}
            aria-label="Rory Clegg — Profile"
          >
            <span className="identity-name">Rory Clegg</span>
            <span className="identity-credentials">MBA · MSc · BEng (Hons)</span>
          </a>
          <nav className="main-nav" aria-label="Main navigation">
            {pages.map((item) => (
              <a
                key={item.id}
                href={`/${item.id}`}
                className={page === item.id ? "active" : ""}
                aria-current={page === item.id ? "page" : undefined}
                onClick={(event) => navigate(event, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="main">
        {page === "profile" && <ProfilePage onNavigate={navigate} />}
        {page === "career" && <CareerPage />}
        {page === "qualifications" && <QualificationsPage />}
        {page === "about" && <AboutPage />}
        {page === "contact" && <ContactPage />}
      </main>

      <footer className="site-footer">
        <span>Rory Clegg</span>
        <span>Manchester, UK</span>
        <span>Professional profile</span>
      </footer>
    </div>
  );
}

function PageIntro({ eyebrow, title, description }) {
  return (
    <section className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {description && <p className="intro-copy">{description}</p>}
    </section>
  );
}

function ProfilePage({ onNavigate }) {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Software Development Team Leader & Project Manager</p>
          <h1>
            Building teams.
            <br />
            Delivering <em>what matters.</em>
          </h1>
          <p className="hero-summary">
            Highly accomplished Software Development Manager / Team Leader and Project Manager with extensive experience delivering web, cloud, mobile and
            desktop applications using AI-assisted Development and Agile methodologies.
          </p>
          <div className="hero-links">
            <a className="text-link" href="/career" onClick={(event) => onNavigate(event, "career")}>
              Explore my career <span aria-hidden="true">↗</span>
            </a>
            <span className="hero-location">Manchester, United Kingdom</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Rory Clegg, project and technology leader">
          <div className="art-grid" />
          <span className="art-mark">RC</span>
          <span className="art-caption">People · Product · Progress</span>
          <span className="art-index">01 / PROFILE</span>
        </div>
      </section>

      <section className="content-section profile-section">
        <div className="section-heading">
          <p className="eyebrow">01 / Profile</p>
          <h2>Steady leadership.<br />Meaningful delivery.</h2>
        </div>
        <div className="section-body">
          <p className="large-copy">
            A strong leader with the people skills to build and maintain happy,
            productive teams across globally distributed sites.
          </p>
          <p>
            Experienced in guiding complex software programmes from business
            case through delivery and post-implementation support, while
            balancing customer needs, technical realities and business goals.
          </p>
        </div>
      </section>

      <section className="content-section skills-section">
        <div className="section-heading">
          <p className="eyebrow">02 / Key skills</p>
          <h2>Strengths I bring<br />to the work.</h2>
        </div>
        <div className="section-body">
          <ul className="numbered-list">
            {skills.map((skill, index) => (
              <li key={skill}>
                <span className="list-number">{String(index + 1).padStart(2, "0")}</span>
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="achievement-band">
        <div className="achievement-heading">
          <p className="eyebrow">Selected achievements</p>
          <h2>Better outcomes,<br />by design.</h2>
        </div>
        <ul>
          {achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
        </ul>
      </section>
    </>
  );
}

function CareerPage() {
  return (
    <div className="page-wrap">
      <PageIntro
        eyebrow="A career in delivery"
        title="Career"
        description="A progression through software, technology, project and people leadership, with experience leading global teams and delivering complex products."
      />
      <div className="career-list">
        {roles.map((role) => (
          <article className="career-entry" key={role.company}>
            <div className="career-detail">
              <p className="eyebrow">{role.descriptor}</p>
              <h2>{role.company}</h2>
              <p className="career-department">{role.department}</p>
              <ul className="role-list">
                {role.positions.map((position) => <li key={position}>{position}</li>)}
              </ul>
              <ul className="bullet-list">
                {role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function QualificationsPage() {
  return (
    <div className="page-wrap">
      <PageIntro
        eyebrow="Learning & accreditation"
        title="Qualifications"
        description="A blend of software development, testing, AI, project management and agile certifications."
      />
      <section className="content-section professional-section">
        <div className="section-heading">
          <p className="eyebrow">Professional qualifications</p>
          <h2>Learning that<br />keeps moving.</h2>
        </div>
        <div className="section-body">
          <ul className="credential-grid">
            {certifications.map((certification, index) => (
              <li key={certification}>
                <span className="list-number">{String(index + 1).padStart(2, "0")}</span>
                <span>{certification}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="content-section qualifications-section">
        <div className="section-heading">
          <p className="eyebrow">Education</p>
          <h2>Academic<br />foundations.</h2>
        </div>
        <div className="section-body">
          <div className="education-list">
            {education.map((item) => (
              <article className="education-card" key={item.school}>
                <div>
                  <h3>{item.school}</h3>
                  {item.note && <p className="muted">{item.note}</p>}
                </div>
                <div>
                  <p className="qualification-name">{item.qualification}</p>
                  <p className="muted">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="page-wrap">
      <PageIntro
        eyebrow="Beyond the job title"
        title="About"
        description="The people, interests and curiosity that make up life beyond the working day."
      />
      <section className="content-section about-section">
        <div className="section-heading">
          <p className="eyebrow">Personal details</p>
          <h2>A little<br />more about me.</h2>
        </div>
        <div className="section-body">
          <dl className="details-list">
            <div><dt>Based in</dt><dd>Manchester, United Kingdom</dd></div>
            <div><dt>Nationality</dt><dd>British</dd></div>
            <div><dt>Family</dt><dd>Married</dd></div>
            <div><dt>Driving licence</dt><dd>Full UK licence (clean)</dd></div>
            <div><dt>Health</dt><dd>Excellent - No sick days since starting at bet365 in 2020</dd></div>
            <div>
              <dt>LinkedIn</dt>
              <dd><a href="https://www.linkedin.com/in/rory-clegg-mba-msc-beng-hons-6a4783b" target="_blank" rel="noreferrer">linkedin.com/in/rory-clegg-mba-msc-beng-hons-6a4783b ↗</a></dd>
            </div>
            <div>
              <dt>GitHub</dt>
              <dd><a href="https://github.com/roryclegg" target="_blank" rel="noreferrer">github.com/roryclegg ↗</a></dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="content-section interests-section">
        <div className="section-heading">
          <p className="eyebrow">Interests</p>
          <h2>Always curious.<br />Often on the move.</h2>
        </div>
        <div className="section-body">
          <ul className="bullet-list interest-list">
            <li>Swimming and jogging, regularly running 10K, half-marathon and marathon races.</li>
            <li>I enjoy eating out and spending time with my wife, family and friends.</li>
            <li>Developed and maintained a responsive React Single Page Application (SPA) for my wife’s beauty business website in VS Code.  Hosted on Cloudflare, and built for SEO and mobile-first optimisation.</li>
            <li>Enjoy experimenting with and reading about different technologies. Currently using a Raspberry Pi while studying for the Linux Foundation Certified System Administrator qualification.</li>
            <li>Member of the British Computer Society Mentoring Network, supporting the professional development of others in the industry.</li>
            <li>Member of uTest Applause, a community of professional software testers conducting functional testing and usability feedback for clients.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

function ContactPage() {
  return (
    <div className="page-wrap contact-wrap">
      <PageIntro
        eyebrow="Start a conversation"
        title="Contact"
        description="For professional conversations, project opportunities or to connect, please reach out through LinkedIn."
      />
      <section className="contact-card">
        <p className="eyebrow">Rory Clegg · Manchester</p>
        <h2>Good work starts<br />with a conversation.</h2>
        <a
          className="contact-link"
          href="https://www.linkedin.com/in/rory-clegg-mba-msc-beng-hons-6a4783b"
          target="_blank"
          rel="noreferrer"
        >
          Connect on LinkedIn <span aria-hidden="true">↗</span>
        </a>
        <p className="contact-note">MBA · MSc · BEng (Hons)</p>
      </section>
    </div>
  );
}

export default App;
