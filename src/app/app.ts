import { Component, inject, AfterViewInit, HostListener, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface Expertise {
  title: string;
  subtitle: string;
  description: string;
}

interface Project {
  title: string;
  category: string;
  link: string;
}

interface Experience {
  role: string;
  company: string;
  period: string;
  location?: string;
  website?: string;
  description: string;
  skills: string[];
  responsibilities: string[];
  projects?: string[];
}

interface Testimonial {
  summary: string;
  author: string;
  role: string;
  company?: string;
  context: string;
  initials: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit {
  protected readonly platformId = inject(PLATFORM_ID);

  protected readonly name = 'Christian Santos de Leon';
  protected readonly heroName = 'Christian de Leon';
  protected readonly title = 'Software Engineer, Back-end & API Developer';
  protected readonly subtitle = 'Software Engineer focused on building reliable, maintainable software';
  protected readonly email = 'christiansantosdeleon@gmail.com';
  protected readonly phone = '+63 919 429 5847';

  protected readonly about =
    'Software Engineer focused on building reliable, maintainable software through modern development practices, ' +
    'including AI-assisted development and Spec-Driven Development (SDD). I use Spec-Driven Development to turn ' +
    'requirements into clear, testable specifications before implementation, helping improve consistency, reduce ' +
    'ambiguity, and make AI-assisted coding workflows more predictable. Interested in software architecture, ' +
    'developer productivity, automation, and practical applications of AI in the software development lifecycle.';

  protected readonly featuredProject = {
    title: 'KYC Solutions Platform',
    description: 'Enterprise KYC solutions with secure API gateway and CI/CD pipelines',
    link: '#'
  };

  protected readonly expertise: Expertise[] = [
    {
      title: 'Back-end Development',
      subtitle: 'Java, Spring Boot, Hibernate, EJB, JMS',
      description: 'Enterprise-grade back-end systems, APIs, and microservices with a focus on reliability and maintainability.'
    },
    {
      title: 'AI-Assisted Development',
      subtitle: 'Spec-Driven Development (SDD)',
      description: 'Turning requirements into clear, testable specifications before implementation to improve consistency and reduce ambiguity.'
    },
    {
      title: 'DevOps & Cloud',
      subtitle: 'Docker, Kubernetes, AWS, CI/CD',
      description: 'Containerization, orchestration, and cloud deployment with automated testing and CI/CD pipelines.'
    },
    {
      title: 'Databases',
      subtitle: 'Oracle, SQL Server, MySQL, PostgreSQL, MongoDB',
      description: 'Relational and NoSQL database design, implementation, and optimization across multiple platforms.'
    }
  ];

  protected readonly quote = {
    text: "Sometimes the best way to solve a problem is to help others.",
    author: 'Uncle Iroh',
    source: 'Avatar: The Last Airbender'
  };

  protected readonly projects: Project[] = [
    {
      title: 'Metropolitan Bank & Trust Company – KYC Solutions',
      category: 'Back-end Development',
      link: '#'
    },
    {
      title: 'Union Bank of the Philippines – Technical Lead',
      category: 'Back-end Development',
      link: '#'
    },
    {
      title: 'Bank Alfalah, Pakistan – Non-Financial Microservices',
      category: 'Microservices',
      link: '#'
    },
    {
      title: 'Sacom Bank, Vietnam – Non-Financial Microservices',
      category: 'Microservices',
      link: '#'
    },
    {
      title: 'Phongsavanh Bank, Laos – OmniCard System & 3DS ACS',
      category: 'Payment Systems',
      link: '#'
    },
    {
      title: 'AmBank, Malaysia – Visa Installment Compliance',
      category: 'Payment Systems',
      link: '#'
    },
    {
      title: 'Bank Islam Brunei Darussalam – Cards Payment Authorization',
      category: 'Payment Systems',
      link: '#'
    },
    {
      title: 'Maybank IVR Project',
      category: 'IVR Systems',
      link: '#'
    },
    {
      title: 'Hong Leong Bank IVR Project',
      category: 'IVR Systems',
      link: '#'
    },
    {
      title: 'CIMB IVR Project',
      category: 'IVR Systems',
      link: '#'
    },
    {
      title: 'UOB IVR Project',
      category: 'IVR Systems',
      link: '#'
    }
  ];

  protected readonly experience: Experience[] = [
    {
      role: 'Back-end Developer',
      company: 'Ascendion Digital Solutions Philippines Inc.',
      period: 'June 2025 – Present',
      location: 'Makati, Philippines',
      description:
        'Delivered complex enterprise technology solutions through effective architecture, implementation, and technical decision-making. Led and mentored technical teams, fostering knowledge sharing, collaboration, and engineering best practices.',
      skills: ['Java', 'Spring Boot', 'SDD', 'AI-Assisted Development', 'OAuth2', 'Jenkins', 'CI/CD'],
      responsibilities: [
        'Led end-to-end software architecture, API contract design, and secure data-handling practices for KYC solutions.',
        'Designed and enforced secure API gateway practices, including OAuth2, IP whitelisting, schema validation.',
        'Implemented Jenkins-based automated testing and CI/CD pipelines, contributing to a 75% reduction in SLA breaches.',
        'Established complete audit-trail lineage across the data lifecycle for traceability and compliance.',
        'Applied Spec-Driven Development (SDD) to translate requirements into structured, testable specifications.',
        'Integrated SDD with AI-assisted development workflows, improving code consistency and traceability.',
        'Mentored developers across frontend, backend, SQL, API integration, and software engineering best practices.'
      ],
      projects: ['Metropolitan Bank & Trust Company (Backend Developer)', 'Union Bank of the Philippines (Technical Lead)']
    },
    {
      role: 'Software Engineer',
      company: 'JMA Global IT Sdn Bhd',
      period: 'February 2023 – February 2025',
      location: 'Malaysia',
      description:
        'Designed and developed fully featured web applications, APIs and microservices. Implemented cross-browser friendly and responsive design. Designed and implemented databases to support data-driven applications.',
      skills: ['Java', 'Spring Boot', 'REST', 'SOAP', 'Microservices', '3DS ACS', 'EMV', 'Tokenization'],
      responsibilities: [
        'Handled and implemented 3DS ACS for payment authentication flows for online transactions.',
        'Handled authorization process for different payment associations (MasterCard, Visa, CUP, and other local payment associations).',
        'Applied tokenization, AML, EMV chip, and magstripe entry for credit cards.',
        'Developed web services for non-financial and financial services.',
        'Directly communicated with clients for concerns and issues.',
        'Monitored and maintained production systems.',
        'Developed technical documents to guide and train in-house support and operations personnel.'
      ],
      projects: [
        'Silverlake Symmetri Sdn Bhd',
        'Bank Alfalah, Pakistan (Non-Financial Microservices)',
        'Sacom Bank, Vietnam (Non-Financial Microservices)',
        'Phongsavanh Bank, Laos (OmniCard System and 3DS ACS)',
        'AmBank, Malaysia (Visa Installment Compliance)',
        'Bank Islam Brunei Darussalam (Cards Payment Authorization)'
      ]
    },
    {
      role: 'Senior Software Developer',
      company: "O'Connor's Engineering Sdn Bhd",
      period: 'November 2012 – February 2023',
      location: 'Petaling Jaya, Selangor',
      description:
        'Provided analysis of existing practices and made recommendations for improvements. Overall technical responsibility of projects, overseeing design, implementation, testing, and debugging of software according to schedules.',
      skills: ['Java', 'IVR', 'SOAP', 'JMS', 'JDBC', 'MQ', 'Web Services'],
      responsibilities: [
        'Designed, built, and maintained Java-based IVR applications and websites.',
        'Developed Java applications to interface with MQ, web service, SOAP, and JDBC.',
        'Developed well-designed, efficient, and testable code.',
        'Conducted software analysis, programming, testing, and debugging.',
        'Produced detailed design documentation like functional and technical specification, and application manual.',
        'Managed and mentored junior developers and engineers.',
        'Conducted training for all business users.'
      ],
      projects: [
        'Maybank IVR Project',
        'Hong Leong Bank IVR Project',
        'CIMB IVR Project',
        'UOB IVR Project'
      ]
    },
    {
      role: 'Assistant Manager – CRM & Consulting',
      company: 'Scicom (MSC) Berhad',
      period: 'December 2003 – October 2012',
      location: 'Kuala Lumpur, Malaysia',
      description:
        'Acted as lead person over other software engineers within the software unit. Responsible for scheduling, analyzing, designing, implementing, maintaining, and evaluating internal Contact Center industry-specific applications.',
      skills: ['CRM', 'Database Design', 'Contact Center Systems', 'Web Applications'],
      responsibilities: [
        'Analyzed user needs and designed, developed, and tested computer and internet/intranet-based applications.',
        'Designed and managed database management systems and coordinated database changes.',
        'Planned, coordinated, and implemented security measures to safeguard computer databases.',
        'Maintained application servers, web servers, and database servers.',
        'Coordinated disaster recovery including backing up and replicating applications and databases.',
        'Provided technical advice in application development and resource optimization.'
      ]
    }
  ];

  protected readonly contact = {
    heading: 'Available for select opportunities',
    subheading:
      "I'm open to new challenges in back-end engineering, software architecture, and AI-assisted development.",
    email: this.email,
    phone: this.phone
  };

  protected readonly technicalSkills = {
    languages: 'Java, Spring Boot, Hibernate, EJB, JMS, ASP.NET, C#, VB.NET, VBScript, VBA, JavaScript, NodeJS, Angular, HTML5, CSS',
    databases: 'Oracle, Microsoft SQL Server, MySQL, DB2, PostgreSQL, MongoDB, SQLite, MariaDB',
    messaging: 'ActiveMQ, RabbitMQ, Pulsar, SOAP, REST, Web Services, Microservices, Tokenization, EMV, Erlang',
    devops: 'Docker, Podman, Kubernetes, OpenShift, Minikube, Colima, Portainer, Jenkins, CI/CD',
    cloud: 'AWS, Keycloak, Apisix, Appian, OutSystems',
    tools: 'Eclipse, NetBeans, JDeveloper, Visual Studio, IntelliJ, GitHub Copilot, Claude, Cursor, ChatGPT, Codex, Git, GitHub, GitLab'
  };

  protected readonly featuredCategory = 'All';
  protected selectedCategory = 'All';
  protected readonly categories = ['All', 'Back-end Development', 'Microservices', 'Payment Systems', 'IVR Systems'];
  protected activeSection = 'hero-section';
  protected isAtPageBottom = false;

  protected readonly testimonials: Testimonial[] = [
    {
      summary: 'Recognizes Christian’s role in launching a centralized performance platform, later leading a three-engineer team, and bringing strong technical judgment and collaboration.',
      author: 'Anthony Liaw',
      role: 'Business Insights & Operational Excellence',
      company: 'FedEx',
      context: 'Managed Christian directly',
      initials: 'AL'
    },
    {
      summary: 'Praises Christian’s software development skills, commitment, and clear problem-solving grounded in project requirements.',
      author: 'Kaveh Zoghi',
      role: 'Technology leader in AI, fintech & iGaming',
      company: 'Mentera Space',
      context: 'Worked on the same team',
      initials: 'KZ'
    },
    {
      summary: 'Highlights Christian’s careful planning, follow-through, practical solutions under pressure, and positive approach to challenging situations.',
      author: 'Fabiola Patrick',
      role: 'HR & Administration Manager',
      company: 'Freelance',
      context: 'Worked across teams',
      initials: 'FP'
    },
    {
      summary: 'Recognizes Christian’s ability to turn project scope into clear action plans, useful solutions, and improved processes.',
      author: 'Adisak Sapphaphokha',
      role: 'Senior Delivery Project Executive',
      company: 'Concentrix',
      context: 'Worked across teams',
      initials: 'AS'
    },
    {
      summary: 'Describes Christian as a positive, approachable manager who combines strong leadership with technical skill.',
      author: 'Bimal Lakshitha',
      role: 'Enterprise Solutions Architect',
      company: 'Carlisle Homes',
      context: 'Christian was senior to Bimal',
      initials: 'BL'
    },
    {
      summary: 'Emphasizes Christian’s adaptability across MIS and software development, reliable work, and value as a colleague.',
      author: 'Hicham Haidar',
      role: 'Vice President, Quality & Customer Experience',
      company: 'Scicom MSC Berhad',
      context: 'Worked across teams',
      initials: 'HH'
    },
    {
      summary: 'Notes Christian’s understanding of business and technology needs, contributions to internal applications, and professional collaboration.',
      author: 'Mohamed Chaara',
      role: 'Startup & Operations Management',
      context: 'Worked across teams',
      initials: 'MC'
    },
    {
      summary: 'Recognizes Christian’s technical foundation, thoughtful code improvements, and ability to deliver maintainable solutions.',
      author: 'Jalis Chowdhury',
      role: 'DevOps, Cloud & Solutions Architecture',
      context: 'Christian was senior to Jalis',
      initials: 'JC'
    },
    {
      summary: 'Highlights Christian’s technical and organizational strengths in delivering a complex CRM solution on schedule and to a high standard.',
      author: 'Dr. Mohamed Naeim',
      role: 'Country GM, Energy Services',
      company: 'Integrated Wellhead Services',
      context: 'Worked across teams',
      initials: 'MN'
    },
    {
      summary: 'Praises Christian’s energetic, supportive leadership, mentorship, and positive relationships with colleagues and clients.',
      author: 'Hissein Idriss',
      role: 'AI Center of Excellence, Islamic Development Bank',
      company: 'Islamic Development Bank (IsDB)',
      context: 'Reported directly to Christian',
      initials: 'HI'
    }
  ];

  ngAfterViewInit(): void {
    this.initScrollReveal();
    this.setStaggerDelays();
    this.updateActiveSection();
    this.updateScrollCue();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.updateActiveSection();
    this.handleHeaderScroll();
    this.updateScrollCue();
  }

  private initScrollReveal(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.12
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
      observer.observe(el as Element);
    });
  }

  private setStaggerDelays(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    document.querySelectorAll('.experience-card').forEach((el, idx) => {
      (el as HTMLElement).style.transitionDelay = `${idx * 0.12}s`;
    });

    document.querySelectorAll('.project-card').forEach((el, idx) => {
      (el as HTMLElement).style.transitionDelay = `${idx * 0.08}s`;
    });

    document.querySelectorAll('.testimonial-card').forEach((el, idx) => {
      (el as HTMLElement).style.transitionDelay = `${idx * 0.12}s`;
    });

    document.querySelectorAll('.skill-category').forEach((el, idx) => {
      (el as HTMLElement).style.transitionDelay = `${idx * 0.1}s`;
    });
  }

  private updateActiveSection(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const sections = ['hero-section', 'expertise', 'work', 'experience', 'skills', 'testimonials', 'contact'];
    const activationPoint = window.scrollY + window.innerHeight / 2;
    let activeSection = sections[0];

    for (const section of sections) {
      const el = document.getElementById(section);
      if (!el) {
        continue;
      }

      if (el.offsetTop > activationPoint) {
        break;
      }

      activeSection = section;
    }

    this.activeSection = activeSection;
  }

  private handleHeaderScroll(): void {
    const header = document.querySelector('.site-header');
    if (header) {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  }

  private updateScrollCue(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const scrollHeight = document.documentElement.scrollHeight;
    const viewportBottom = window.scrollY + window.innerHeight;
    this.isAtPageBottom =
      scrollHeight > window.innerHeight && viewportBottom >= scrollHeight - 8;
  }

  scrollToSection(sectionId: string, event?: Event): void {
    event?.preventDefault();
    const el = document.getElementById(sectionId);
    if (el) {
      this.activeSection = sectionId;
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  scrollPage(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (this.isAtPageBottom) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const nextSection = Array.from(document.querySelectorAll<HTMLElement>('#main > section')).find(
      (section) => section.getBoundingClientRect().top > 1,
    );
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  }

  setCategory(category: string): void {
    this.selectedCategory = category;
  }

  get filteredProjects() {
    if (this.selectedCategory === 'All') {
      return this.projects;
    }
    return this.projects.filter((p) => p.category === this.selectedCategory);
  }

  /* ---------- Warm Material Design color palette ---------- */
  private readonly primary = '#65d5e6';
  private readonly primaryContainer = '#12313a';
  private readonly secondary = '#a78bfa';

  /* ---------- SVG placeholder generators ---------- */

  protected logoSvg(): string {
    return (
      'data:image/svg+xml;utf8,' +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="140" viewBox="0 0 200 140">
          <defs>
            <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${this.primary}"/>
              <stop offset="100%" stop-color="${this.secondary}"/>
            </linearGradient>
          </defs>
          <rect width="200" height="140" rx="24" fill="url(#g1)"/>
          <circle cx="64" cy="46" r="20" fill="rgba(255,255,255,0.2)"/>
          <circle cx="136" cy="94" r="20" fill="rgba(255,255,255,0.15)"/>
          <path d="M80 50c0 4-3 7-7 7s-7-3-7-7 3-7 7-7 7 3 7 7zM120 50c0 4-3 7-7 7s-7-3-7-7 3-7 7-7 7 3 7 7z" fill="rgba(255,255,255,0.3)"/>
          <path d="M64 90Q64 100 76 100T88 90" stroke="rgba(255,255,255,0.4)" stroke-width="3" fill="none" stroke-linecap="round"/>
          <text x="100" y="78" font-family="Inter, sans-serif" font-size="34" font-weight="700" fill="white" text-anchor="middle">CS</text>
          <text x="100" y="114" font-family="Inter, sans-serif" font-size="12" fill="rgba(255,255,255,0.85)" text-anchor="middle" letter-spacing="2">de Leon</text>
        </svg>`
      )
    );
  }

}
