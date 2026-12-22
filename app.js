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
        headline: "Playwright is my main tool.",
        current: "At Innova Bilişim, my latest project runs on Playwright and TypeScript. I write end-to-end web tests and API tests, structure them with the Page Object Model, run them in CI and report the results.",
        toolbox: "Around that I use Selenium, Java, SOAP UI, Groovy, Jenkins and SQL for web, mobile and API testing. I joined Innova in November 2024.",
        background: "Before that, I worked on backend development at Türk Telekom as a long-term intern, where I gained hands-on experience with Java and SQL. I graduated in Computer Engineering from TED University in 2024.",
        focus: ["Playwright", "TypeScript", "Test Automation", "API Testing", "CI/CD", "Java", "SQL"]
      },

      // EXPERIENCE (months as "YYYY-MM"; no end means it is still running)
      experience: [
        {
          role: "Software Development Engineer in Test",
          place: "Innova Bilişim",
          start: "2024-11",
          end: null,
          text: "Web, mobile and API testing. Playwright with TypeScript on my latest project, along with Selenium, Java, SOAP UI, Groovy, Jenkins and Oracle SQL."
        },
        {
          role: "Junior Back-End Developer",
          place: "Türk Telekom, long-term internship",
          start: "2023-09",
          end: "2024-06",
          text: "Backend development with Java and SQL, tracked in Jira."
        },
        {
          role: "IT Intern",
          place: "Türk Telekom",
          start: "2023-07",
          end: "2023-08"
        },
        {
          role: "Web Developer Intern",
          place: "Lenora Bilişim",
          start: "2023-01",
          end: "2023-02",
          text: "HTML, CSS and basic Vue.js. Built a personal portfolio website."
        },
        {
          role: "Computer Engineering",
          place: "TED University",
          start: "2020-10",
          end: "2024-06",
          education: true,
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

    // Places every job on one shared time axis, in percent
    timeline() {
      const toMonths = value => {
        const [year, month] = value.split("-").map(Number);
        return year * 12 + month - 1;
      };
      const format = value => new Date(value + "-01T00:00:00Z")
          .toLocaleDateString("en", { month: "short", year: "numeric", timeZone: "UTC" });
      const today = new Date();
      const now = today.getFullYear() * 12 + today.getMonth() + 1;
      const first = Math.min(...this.experience.map(job => toMonths(job.start)));
      const percent = months => (months / (now - first)) * 100;

      const rows = this.experience.map(job => {
        const start = toMonths(job.start);
        const end = job.end ? toMonths(job.end) + 1 : now;
        return {
          ...job,
          dates: format(job.start) + " – " + (job.end ? format(job.end) : "now"),
          left: percent(start - first),
          width: percent(end - start)
        };
      });

      const years = [];
      for (let year = Math.ceil(first / 12); year * 12 < now; year++) {
        years.push({ label: String(year), left: percent(year * 12 - first) });
      }

      return { rows, years };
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
      // Appears once the opening scene is behind the visitor
      const scene = document.getElementById("home");
      this.showButton = window.scrollY > scene.offsetHeight - window.innerHeight / 2;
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