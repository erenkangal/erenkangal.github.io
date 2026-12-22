const app = Vue.createApp({
  data() {
    return {
      menuOpen: false,
      activeSection: "home",
      cvDownloads: [
        {
          language: "tr",
          label: "Türkçe CV",
          path: "assets/GökalpErenKangalCV_Turkce.pdf"
        },
        {
          language: "en",
          label: "English CV/Resume",
          path: "assets/GökalpErenKangalResumeCV_en.pdf"
        }
      ],
      navItems: [
        { text: "Home", href: "#home" },
        { text: "About Me", href: "#aboutMe" },
        { text: "Experience", href: "#experience" },
        { text: "Skills", href: "#skills" },
        { text: "Projects", href: "#projects" },
        { text: "Contact", href: "#contact" }
      ],

      // ABOUT ME
      aboutMe: {
        role: "Software Development Engineer in Test at Innova Bilişim",
        intro: "I'm Eren, a Computer Engineering graduate from TED University in 2024. I build reliable software by combining development experience with a practical approach to testing.",
        current: "At Innova Bilişim, I have worked on web, mobile, and API testing since November 2024. In my latest project I write end-to-end and API tests with Playwright and TypeScript. I also use Selenium, Java, SOAP UI, Groovy, Jenkins, and SQL.",
        background: "Before that, I worked on backend development at Türk Telekom as a Long-Term Intern, where I gained hands-on experience with Java and SQL.",
        focus: ["Playwright", "Test Automation", "API Testing", "TypeScript", "Java", "CI/CD", "SQL"]
      },

      // EXPERIENCE
      experience: [
        {
          dates: "Nov 2024 – now",
          role: "Software Development Engineer in Test",
          place: "Innova Bilişim",
          text: "Web, mobile and API testing with Playwright, TypeScript, Selenium, Java, SOAP UI, Groovy, Jenkins and Oracle SQL."
        },
        {
          dates: "Sep 2023 – Jun 2024",
          role: "Junior Back-End Developer",
          place: "Türk Telekom, long-term internship",
          text: "Backend development with Java and SQL, tracked in Jira."
        },
        {
          dates: "Jul 2023 – Aug 2023",
          role: "IT Intern",
          place: "Türk Telekom"
        },
        {
          dates: "Jan 2023 – Feb 2023",
          role: "Web Developer Intern",
          place: "Lenora Bilişim",
          text: "HTML, CSS and basic Vue.js. Built a personal portfolio website."
        },
        {
          dates: "Oct 2020 – Jun 2024",
          role: "Computer Engineering",
          place: "TED University",
          text: "Senior project: TripWitch, a route optimization app built with Flutter and Firebase."
        }
      ],

      // PLAYWRIGHT (shown as a test report)
      playwrightReport: {
        file: "playwright.spec.ts",
        checks: [
          "writes end-to-end web tests in TypeScript",
          "tests APIs alongside the UI",
          "keeps suites readable with the Page Object Model",
          "runs them in CI",
          "reports the results"
        ]
      },

      // SKILLS
      skills: [
        {
          title: "Testing",
          items: [
            { name: "Playwright", level: "Advanced" },
            { name: "Selenium", level: "Intermediate" },
            { name: "SOAP UI", level: "Intermediate" },
            { name: "JUnit", level: "Intermediate" },
            { name: "TestNG", level: "Intermediate" },
            { name: "CodeceptJS", level: "Beginner" }
          ]
        },
        {
          title: "Back-End",
          items: [
            { name: "Java", level: "Intermediate" },
            { name: "SQL", level: "Intermediate" },
            { name: "C", level: "Beginner" },
            { name: "Python", level: "Beginner" }
          ]
        },
        {
          title: "Front-End",
          items: [
            { name: "HTML", level: "Intermediate" },
            { name: "CSS", level: "Intermediate" },
            { name: "JavaScript", level: "Beginner" },
            { name: "Vue.js", level: "Beginner" }
          ]
        },
        {
          title: "Languages",
          items: [
            { name: "Turkish", level: "Native" },
            { name: "English", level: "C1" },
            { name: "Italian", level: "A1" }
          ]
        }
      ],

      // PROJECTS
      projects: [
        {
          id: 4,
          title: "Test Automation Projects",
          description:
              "Test automation projects with Playwright, CodeceptJS, Selenium, JUnit, and TestNG.",
          technologies: [
            "Playwright",
            "CodeceptJS",
            "Selenium",
            "Java",
            "JUnit",
            "TestNG"
          ],
          art: "ui",
          links: [
            {
              label: "Booking Test w/CodeceptJS",
              url: "https://github.com/erenkangal/BookingTestWithCodeceptJS"
            },
            {
              label: "Booking Test w/Selenium",
              url: "https://github.com/erenkangal/BookingTestWithSelenium"
            },
            {
              label: "Complete Project Testing with Java",
              url: "https://github.com/erenkangal/integrationTesting"
            }
          ]
        },
        {
          id: 2,
          title: "Python Projects",
          description:
              "Collection of Python applications including data structures, algorithms, and network programming implementations.",
          technologies: [
            "Python",
            "TCP/UDP",
            "Data Structures",
            "Algorithms",
            "Image Processing"
          ],
          art: "network",
          links: [
            {
              label: "TCP Socket",
              url: "https://github.com/erenkangal/TCPsocketProgrammnig"
            },
            {
              label: "UDP Socket",
              url: "https://github.com/erenkangal/UDPsocketProgramming"
            },
            {
              label: "Erosion",
              url: "https://github.com/erenkangal/erosion"
            },
            {
              label: "PSNR Matlab",
              url: "https://github.com/erenkangal/psnrMatlab"
            }
          ]
        },
        {
          id: 1,
          title: "Portfolio Website",
          description:
              "A responsive personal portfolio website built with Vue.js, featuring dark mode, smooth animations, and bilingual CV downloads.",
          technologies: ["Vue.js", "HTML", "CSS", "JavaScript"],
          art: "api",
          links: [
            {
              label: "View Code",
              url: "https://github.com/erenkangal/erenkangal.github.io"
            },
            {
              label: "Live Demo",
              url: "https://erenkangal.github.io"
            }
          ]
        }
      ],

      // SOCIAL MEDIA
      social: {
        linkedin: "https://www.linkedin.com/in/eren-kangal-b00aab1b4/",
        instagram: "https://www.instagram.com/ekangal1/",
        twitter: "https://twitter.com/ekangal0",
        github: "https://github.com/erenkangal"
      },

      // CONTACT FORM
      form: {
        name: "",
        email: "",
        message: ""
      },
      formStatus: {
        submitted: false,
        loading: false,
        error: null
      },

      // THEME
      isDarkMode: document.documentElement.classList.contains("dark-mode"),

      //go-top button
      showButton: false,
      
      // PROJECT FILTERS
      projectFilters: {
        search: "",
        technology: "all",
      },
    };
  },

  computed: {
    // Playwright gets its own block; every other skill stays in the lists
    mainSkill() {
      return this.skills.flatMap(category => category.items).find(item => item.name === "Playwright");
    },

    otherSkills() {
      return this.skills.map(category => ({
        ...category,
        items: category.items.filter(item => item !== this.mainSkill)
      }));
    },

    hasActiveFilters() {
      return this.projectFilters.search !== "" || this.projectFilters.technology !== "all";
    },

    filteredProjects() {
      return this.projects.filter(project => {
        const matchesSearch = project.title.toLowerCase().includes(this.projectFilters.search.toLowerCase()) ||
                             project.description.toLowerCase().includes(this.projectFilters.search.toLowerCase());
        const matchesTechnology = this.projectFilters.technology === "all" || 
                                 project.technologies.includes(this.projectFilters.technology);

        return matchesSearch && matchesTechnology;
      });
    },
    
    availableTechnologies() {
      const allTechs = this.projects.flatMap(project => project.technologies);
      return [...new Set(allTechs)];
    }
  },

  methods: {
    async submitForm(event) {
      event.preventDefault();

      if (this.formStatus.loading) return;

      this.formStatus.loading = true;
      this.formStatus.error = null;
      this.formStatus.submitted = false;

      try {
        const response = await fetch(
            "https://formspree.io/f/xkjgkwpn",
            {
              method: "POST",
              headers: {
                Accept: "application/json"
              },
              body: new FormData(event.target)
            }
        );

        if (!response.ok) {
          const result = await response.json().catch(() => ({}));

          throw new Error(
              result.errors?.map(error => error.message).join(", ") ||
              "Failed to send message. Please try again."
          );
        }

        this.formStatus.submitted = true;
        this.form.name = "";
        this.form.email = "";
        this.form.message = "";

      } catch (error) {
        this.formStatus.error =
            error instanceof TypeError
                ? "Could not connect. Please try again."
                : error.message;
      } finally {
        this.formStatus.loading = false;
      }
    },

    // Escape closes the mobile menu and hands the focus back to its button
    closeMenu() {
      if (!this.menuOpen) return;
      this.menuOpen = false;
      this.$refs.menuToggle.focus();
    },

    toggleDarkMode() {
      this.isDarkMode = !this.isDarkMode;
      document.documentElement.classList.toggle("dark-mode", this.isDarkMode);
      document.querySelector('meta[name="theme-color"]').content = this.isDarkMode ? "#0D0F11" : "#E8EAEC";
    },

    handleScroll() {
      this.showButton = window.scrollY > window.innerHeight / 2;
    },
    
    // PROJECT INTERACTIONS
    clearFilters() {
      this.projectFilters.search = "";
      this.projectFilters.technology = "all";
    },
  },

  mounted() {
    // Highlights the current section in the navigation
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) this.activeSection = entry.target.id;
      });
    }, {
      rootMargin: "-45% 0px -50% 0px"
    });
    document.querySelectorAll("main > section").forEach(section => observer.observe(section));

    window.addEventListener("scroll", this.handleScroll, { passive: true });
    this.handleScroll();

    startMotion();
  },

  watch: {
    isDarkMode(newVal) {
      // Storage can be blocked by the browser; the theme still switches
      try { localStorage.setItem("darkMode", newVal); } catch (e) {}
    }
  }
});

app.mount("#app");