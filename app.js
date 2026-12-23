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
        story: [
          "I'm Eren, a Computer Engineering graduate from TED University in 2024. I build reliable software by combining development experience with a practical approach to testing.",
          "At Innova Bilişim, I have worked on web, mobile, and API testing since November 2024. In my latest project I write end-to-end and API tests with Playwright and TypeScript. I also use Selenium, Java, SOAP UI, Groovy, Jenkins, and SQL.",
          "Before that, I worked on backend development at Türk Telekom as a Long-Term Intern, where I gained hands-on experience with Java and SQL."
        ],
        focus: ["Playwright", "Test Automation", "API Testing", "TypeScript", "Java", "CI/CD", "SQL"]
      },

      // EXPERIENCE
      // start and end are "year-month". Leave end out while it is still going on: the bar then reaches today.
      experienceTypes: {
        work: "Work",
        internship: "Internship",
        education: "Education"
      },
      experience: [
        {
          type: "work",
          start: "2024-11",
          role: "Software Development Engineer in Test",
          place: "Innova Bilişim",
          text: "Web, mobile and API testing with Playwright, TypeScript, Selenium, Java, SOAP UI, Groovy, Jenkins and Oracle SQL.",
          open: true
        },
        {
          type: "internship",
          start: "2023-09",
          end: "2024-06",
          role: "Junior Back-End Developer",
          place: "Türk Telekom, long-term internship",
          text: "Backend development with Java and SQL, tracked in Jira."
        },
        {
          type: "internship",
          start: "2023-07",
          end: "2023-08",
          role: "IT Intern",
          place: "Türk Telekom"
        },
        {
          type: "internship",
          start: "2023-01",
          end: "2023-02",
          role: "Web Developer Intern",
          place: "Lenora Bilişim",
          text: "HTML, CSS and basic Vue.js. Built a personal portfolio website."
        },
        {
          type: "education",
          start: "2020-10",
          end: "2024-06",
          role: "Computer Engineering",
          place: "TED University",
          text: "Senior project: TripWitch, a route optimization app built with Flutter and Firebase."
        }
      ],

      // SKILLS
      skills: [
        {
          title: "Testing",
          items: [
            { name: "Playwright", level: "Advanced", highlight: true },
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
          logos: [
            "images/logos/playwright.svg",
            "images/logos/codeceptjs.svg",
            "images/logos/selenium.svg",
            "images/logos/java.svg",
            "images/logos/junit.svg"
          ],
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
            },
            {
              label: "Portfolio Tests w/Playwright",
              url: "https://github.com/erenkangal/erenkangal.github.io/actions/workflows/tests.yml"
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
          logos: ["images/logos/python.svg"],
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
          logos: [
            "images/logos/vue.svg",
            "images/logos/html.svg",
            "images/logos/css.svg",
            "images/logos/javascript.svg"
          ],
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
    // Turns the start and end of each experience into a bar on an axis that runs from the first year to today
    timeline() {
      const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const toMonth = date => {
        const [year, month] = date.split("-").map(Number);
        return year * 12 + month - 1;
      };
      const toText = month => `${names[month % 12]} ${Math.floor(month / 12)}`;
      const count = (number, unit) => (number ? `${number} ${unit}${number > 1 ? "s" : ""}` : "");

      const now = new Date();
      const thisMonth = now.getFullYear() * 12 + now.getMonth();
      const today = thisMonth + now.getDate() / 31;
      const axisStart = Math.floor(Math.min(...this.experience.map(job => toMonth(job.start))) / 12) * 12;
      const axisLength = today - axisStart;
      const percent = months => `${(months / axisLength) * 100}%`;

      const jobs = this.experience.map(job => {
        const start = toMonth(job.start);
        const last = job.end ? toMonth(job.end) : thisMonth;
        const length = last - start + 1;
        return {
          job,
          dates: `${toText(start)} – ${job.end ? toText(last) : "now"}`,
          length: [count(Math.floor(length / 12), "year"), count(length % 12, "month")].filter(Boolean).join(" "),
          bar: {
            left: percent(start - axisStart),
            width: percent((job.end ? Math.min(last + 1, today) : today) - start)
          }
        };
      });

      // At most eight year labels, so that they still fit on a phone in later years
      const step = Math.ceil(axisLength / 12 / 8) * 12;
      const years = [];
      for (let month = 0; month < axisLength; month += step) {
        years.push({ year: (axisStart + month) / 12, width: percent(Math.min(step, axisLength - month)) });
      }

      return {
        jobs: jobs.sort((a, b) => b.job.start.localeCompare(a.job.start)),
        years,
        yearWidth: percent(12)
      };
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