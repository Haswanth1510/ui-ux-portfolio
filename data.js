// Portfolio data extracted and structured from original bundle
window.PORTFOLIO_DATA = {
  "projects": [
    {
      "title": "TRUEGST – GST Filing Mobile App",
      "type": "Mobile App",
      "tag": "RamScript",
      "category": "real",
      "coverImg": "assets/images/covers/truegst.webp",
      "coverBg": "url('assets/images/covers/truegst.webp') center/cover no-repeat",
      "hasCover": true,
      "overview": "A mobile app that makes GST filing simpler, designed at RamScript Private Limited.",
      "role": "UI/UX Designer",
      "tools": "Figma",
      "process": [
        {
          "title": "Research",
          "desc": "Conducted user interviews and competitive analysis to identify pain points in GST filing workflows."
        },
        {
          "title": "Design",
          "desc": "Designed the end-to-end mobile experience in Figma, covering user flows, wireframes, and high-fidelity prototypes."
        },
        {
          "title": "Testing",
          "desc": "Validated the designs through usability testing sessions and iterated based on user feedback."
        }
      ],
      "caseStudy": {
        "layout": "ph",
        "note": "A selection of screens from this project, designed during my internship at RamScript. The full set of screens is not shown.",
        "brief": "Design brief: a mobile app that simplifies GST filing: capture invoices, review them, and track and file returns in one place.",
        "goals": [
          "Cut the effort of entering invoices by letting people scan them",
          "Show filing status and pending returns at a glance",
          "Keep login and company set-up quick",
          "Make exporting data one tap away"
        ],
        "ia": [
          "Splash",
          "Login and OTP",
          "Company setup",
          "Home",
          "Capture invoice",
          "History",
          "Dashboard",
          "File GST",
          "Export data",
          "Profile"
        ],
        "flow": [
          "Open the app and log in with a mobile number or Truecaller",
          "Set up the company with its GSTIN",
          "Land on Home",
          "Scan or upload an invoice",
          "Review and save the extracted details",
          "Check History and filing status",
          "File pending returns"
        ],
        "decisions": [
          [
            "Two-tab navigation",
            "Home and Scan sit in a fixed bottom bar because capturing invoices is the most repeated action."
          ],
          [
            "One-tap login",
            "Login offers one-tap login with Truecaller above the manual mobile number field, with OTP as the fallback."
          ],
          [
            "Scan, then verify",
            "Capture shows the invoice on a plain backdrop with Capture and Upload buttons. The next screen lists the extracted fields for review, with Re-Capture and Save."
          ],
          [
            "Status at a glance",
            "The dashboard groups each month’s GSTR-1 and GSTR-3B in cards with green Filed, red Not Filed, and grey Pending chips."
          ],
          [
            "Simple history",
            "Invoice History lists months, then splits Purchase and Sales invoices, then shows a table of date, number, and party."
          ],
          [
            "Export in one tap",
            "Export Data offers JSON, Excel, and Tally, each with its own Download button."
          ]
        ],
        "palette": [
          "#1e3a8a",
          "#080f24",
          "#122a6f",
          "#ffffff"
        ],
        "typography": "Clean sans-serif with a navy header that fades to blue, white cards, and small colored status chips.",
        "screens": [
          {
            "src": "assets/images/screens/truegst-1.webp",
            "caption": "Splash"
          },
          {
            "src": "assets/images/screens/truegst-2.webp",
            "caption": "Login"
          },
          {
            "src": "assets/images/screens/truegst-3.webp",
            "caption": "Company setup"
          },
          {
            "src": "assets/images/screens/truegst-4.webp",
            "caption": "Capture invoice"
          },
          {
            "src": "assets/images/screens/truegst-5.webp",
            "caption": "Review invoice"
          },
          {
            "src": "assets/images/screens/truegst-6.webp",
            "caption": "Invoice history"
          },
          {
            "src": "assets/images/screens/truegst-7.webp",
            "caption": "Filing status"
          },
          {
            "src": "assets/images/screens/truegst-8.webp",
            "caption": "Export data"
          }
        ]
      }
    },
    {
      "title": "Paras AI – Conversational Assistant",
      "type": "AI Interface",
      "tag": "RamScript",
      "category": "real",
      "coverImg": "assets/images/covers/paras-ai.webp",
      "coverBg": "url('assets/images/covers/paras-ai.webp') center/cover no-repeat",
      "hasCover": true,
      "overview": "An AI-assistant interface built around conversational UX and progressive disclosure, designed at RamScript Private Limited.",
      "role": "UI/UX Designer",
      "tools": "Figma",
      "process": [
        {
          "title": "Design focus",
          "desc": "Designed an intuitive assistant interface that reveals options step by step instead of overwhelming the user."
        },
        {
          "title": "Accessibility",
          "desc": "Applied WCAG accessibility best practices so the product works for diverse user demographics."
        },
        {
          "title": "Outcome",
          "desc": "Delivered a clean, user-centered design aligned with modern AI product interaction patterns."
        }
      ],
      "caseStudy": {
        "layout": "ph",
        "note": "A selection of screens from this project, designed during my internship at RamScript. The full set of screens is not shown.",
        "brief": "Design brief: a conversational AI assistant where people ask questions in everyday language, including mixed Hindi and English, in a calm and warm interface.",
        "goals": [
          "Make starting a conversation effortless",
          "Keep the interface calm and uncluttered",
          "Be accessible to a broad range of users, following WCAG practices"
        ],
        "ia": [
          "Splash",
          "Login",
          "OTP",
          "Home (Ask)",
          "Chat",
          "Profile"
        ],
        "flow": [
          "Open the app",
          "Log in with a mobile number",
          "Confirm the OTP",
          "Ask a question on Home",
          "Continue in the chat",
          "Check profile and credits"
        ],
        "decisions": [
          [
            "One focus on Home",
            "The Ask screen has one illustration, the line What Can I Help?, and one input bar with a microphone, so there is only one thing to do."
          ],
          [
            "Familiar chat bubbles",
            "User and assistant messages sit on opposite sides in soft bubbles, which suits everyday language."
          ],
          [
            "Warm gold brand",
            "A gold gradient with a white mark carries the splash, login, and OTP screens, and login also has a dark version."
          ],
          [
            "Progressive disclosure",
            "Login asks only for a mobile number, then a six-box OTP. The menu and profile stay behind icons in the header."
          ],
          [
            "Extras out of the chat",
            "AI credits, a score, an upgrade card, and saved conversations live on the Profile screen instead of the chat."
          ]
        ],
        "palette": [
          "#f1c878",
          "#dc953d",
          "#f0f3f8",
          "#0d0d0d"
        ],
        "typography": "A serif wordmark for the brand with a clean sans-serif for conversation.",
        "screens": [
          {
            "src": "assets/images/screens/paras-ai-1.webp",
            "caption": "Splash"
          },
          {
            "src": "assets/images/screens/paras-ai-2.webp",
            "caption": "Home"
          },
          {
            "src": "assets/images/screens/paras-ai-3.webp",
            "caption": "Chat"
          }
        ]
      }
    },
    {
      "title": "Sardha Textiles – Browsing Experience",
      "type": "Website",
      "tag": "Case study",
      "category": "exp",
      "coverImg": "assets/images/covers/sardha-textiles.webp",
      "coverBg": "url('assets/images/covers/sardha-textiles.webp') center/cover no-repeat",
      "hasCover": true,
      "overview": "A brand-aligned website experience for a textile business.",
      "role": "UI/UX Designer",
      "tools": "Figma",
      "process": [
        {
          "title": "Research",
          "desc": "Researched textile industry user needs to shape an intuitive, brand-aligned digital experience."
        },
        {
          "title": "Design",
          "desc": "Designed wireframes, user flows, and high-fidelity mockups in Figma for seamless browsing."
        },
        {
          "title": "Visual hierarchy",
          "desc": "Applied visual hierarchy and accessibility best practices to improve product discoverability."
        }
      ],
      "caseStudy": {
        "layout": "tl",
        "note": null,
        "brief": "Design brief: an intuitive, brand-aligned digital experience for a textile business, shaped by research into textile industry user needs.",
        "goals": [
          "Present the brand’s heritage and craft with an editorial feel",
          "Make collections easy to browse and discover",
          "Give buyers a clear way to send an inquiry or subscribe"
        ],
        "ia": [
          "Home",
          "Our Story",
          "Collections",
          "Contact",
          "Search",
          "Cart"
        ],
        "flow": [
          "Land on Home",
          "Explore Collections",
          "Read Our Story",
          "Send an inquiry",
          "Join the circle newsletter"
        ],
        "decisions": [
          [
            "Editorial typography",
            "Serif display headings paired with a light sans-serif body give the site a heritage, magazine-like voice."
          ],
          [
            "Space and imagery",
            "Generous white space and staggered image sizes on Collections let each fabric’s texture lead the page."
          ],
          [
            "Clear hierarchy",
            "Sections repeat one pattern: a small label, a headline, short copy, and one underlined link, which supports discoverability."
          ],
          [
            "Inquiry made simple",
            "Contact separates atelier and wholesale details and keeps the form to a few underlined fields and one dark button."
          ],
          [
            "Consistent shell",
            "A top navigation with an underlined active page, plus search and cart icons, appears on every page."
          ]
        ],
        "palette": [
          "#faf9f8",
          "#f3f4f3",
          "#2f3333",
          "#faf9f8"
        ],
        "typography": "Serif headings with a light sans-serif body and small uppercase labels for links.",
        "screens": [
          {
            "src": "assets/images/screens/sardha-textiles-1.webp",
            "caption": "Home"
          },
          {
            "src": "assets/images/screens/sardha-textiles-2.webp",
            "caption": "Our Story"
          },
          {
            "src": "assets/images/screens/sardha-textiles-3.webp",
            "caption": "Collections"
          },
          {
            "src": "assets/images/screens/sardha-textiles-4.webp",
            "caption": "Contact"
          }
        ]
      }
    },
    {
      "title": "Doctor Consultation Booking App",
      "type": "Mobile App",
      "tag": "Concept",
      "category": "exp",
      "coverImg": "assets/images/covers/doctor-app.webp",
      "coverBg": "url('assets/images/covers/doctor-app.webp') center/cover no-repeat",
      "hasCover": true,
      "overview": "An online doctor consultation booking app, conceived and designed from scratch.",
      "role": "UI/UX Designer",
      "tools": "Figma",
      "process": [
        {
          "title": "Concept",
          "desc": "Conceptualized the end-to-end consultation booking experience from scratch."
        },
        {
          "title": "Design",
          "desc": "Created user flows, wireframes, and high-fidelity prototypes in Figma focused on ease of scheduling."
        },
        {
          "title": "Accessibility",
          "desc": "Ensured clarity and accessibility in the interface for a diverse range of users."
        }
      ],
      "caseStudy": {
        "layout": "ph",
        "note": null,
        "brief": "Design brief: an end-to-end online consultation booking experience, conceived from scratch, with ease of scheduling as the main goal.",
        "goals": [
          "Make scheduling quick: find a doctor, pick a day, pick a time, book",
          "Keep the interface clear and accessible for a diverse range of users",
          "Bring appointments, calls, and health records into one app"
        ],
        "ia": [
          "Splash",
          "Home",
          "Search and Doctors list",
          "Doctor detail",
          "Appointments",
          "Health records",
          "Profile"
        ],
        "flow": [
          "Open the app",
          "Browse top doctors or search",
          "Open a doctor’s detail",
          "Pick a date and time",
          "Book the appointment",
          "Find it under Upcoming",
          "Join the call"
        ],
        "decisions": [
          [
            "Availability as a day strip",
            "The next six days sit in one horizontal row on the Home card and on Doctor detail, so a slot can be chosen without opening a calendar."
          ],
          [
            "One primary action",
            "Time slots form a plain grid with the selected slot in the brand blue, and a single Book Appointments button is anchored at the bottom."
          ],
          [
            "Appointments, split in two",
            "Upcoming and Completed tabs keep the list short. Each card carries one next step, Join Call, with Cancel kept secondary in red."
          ],
          [
            "Records summary first",
            "Health Records opens with a summary card (blood pressure, cholesterol, blood sugar) before the list of recent records, with Normal, Elevated, and Active chips."
          ],
          [
            "Consistent, thumb-friendly shell",
            "Soft shadows, rounded cards, and a five-item bottom navigation stay the same on every screen."
          ]
        ],
        "palette": [
          "#024067",
          "#2494bb",
          "#ebebeb",
          "#ffffff"
        ],
        "typography": "Clean sans-serif with bold titles and light grey secondary text.",
        "screens": [
          {
            "src": "assets/images/screens/doctor-app-1.webp",
            "caption": "Splash"
          },
          {
            "src": "assets/images/screens/doctor-app-2.webp",
            "caption": "Home"
          },
          {
            "src": "assets/images/screens/doctor-app-3.webp",
            "caption": "Doctors list"
          },
          {
            "src": "assets/images/screens/doctor-app-4.webp",
            "caption": "Doctor detail and booking"
          },
          {
            "src": "assets/images/screens/doctor-app-5.webp",
            "caption": "Appointments"
          },
          {
            "src": "assets/images/screens/doctor-app-6.webp",
            "caption": "Health records"
          }
        ]
      }
    },
    {
      "title": "Unos Web Agency – Booking Page",
      "type": "Web Page",
      "tag": "Design and Dev",
      "category": "exp",
      "coverImg": null,
      "coverBg": "linear-gradient(135deg,#111827,#6b7280)",
      "hasCover": false,
      "overview": "A booking page for a web agency's client acquisition flow.",
      "role": "UI/UX Designer and Frontend Developer",
      "tools": "Figma, HTML, CSS, JavaScript",
      "process": [
        {
          "title": "Goal",
          "desc": "Designed a clean, conversion-focused booking page for the agency's client acquisition flow."
        },
        {
          "title": "Design",
          "desc": "Developed wireframes and high-fidelity mockups with clear CTAs and a clear user journey."
        },
        {
          "title": "UX",
          "desc": "Applied UX best practices to minimize friction and improve booking completion rates."
        }
      ],
      "caseStudy": null
    },
    {
      "title": "Project Management Dashboard",
      "type": "Dashboard",
      "tag": "Concept",
      "category": "exp",
      "coverImg": "assets/images/covers/crextio-dashboard.webp",
      "coverBg": "url('assets/images/covers/crextio-dashboard.webp') center/cover no-repeat",
      "hasCover": true,
      "overview": "A dashboard for tracking material, budget, timeline, site progress, and payments (Crextio).",
      "role": "UI/UX Designer",
      "tools": "Figma",
      "process": [
        {
          "title": "Dashboard",
          "desc": "Designed a comprehensive dashboard tracking material, budget, timeline, site progress, and payments."
        },
        {
          "title": "Communication",
          "desc": "Built intuitive support and chat page flows for seamless team communication inside the platform."
        },
        {
          "title": "Mockups",
          "desc": "Created high-fidelity mockups in Figma focused on data readability and workflow efficiency."
        }
      ],
      "caseStudy": {
        "layout": "wd",
        "note": null,
        "brief": "Design brief: a comprehensive dashboard tracking material, budget, timeline, site progress, and payments, with support and chat flows for team communication.",
        "goals": [
          "Keep data readable at a glance",
          "Support efficient workflows with one clear action per item",
          "Keep the team in contact inside the platform"
        ],
        "ia": [
          "Budget",
          "Timeline",
          "Materials",
          "Site Progress",
          "Payments",
          "Chat",
          "Help and support"
        ],
        "flow": [
          "Check the Budget overview",
          "Request a payment or log an expense",
          "Review Payment milestones",
          "Check Materials and shortages",
          "Track Timeline and Site progress",
          "Message the team in Chat",
          "Get help in Support"
        ],
        "decisions": [
          [
            "Two-level navigation",
            "A top pill bar switches between the six modules while the left sidebar repeats them for quick jumps. The active item turns into a dark pill."
          ],
          [
            "One dark card for what matters",
            "In each module a single dark card is reserved for the most urgent figure: active liabilities, upcoming liabilities, critical shortages."
          ],
          [
            "Scannable status",
            "Paid, Pending, Upcoming, Overdue, Delayed, and On Site use the same chips and colors across tables."
          ],
          [
            "One action per row",
            "Payment rows end in a single next step such as View Receipt, Review and Approve, or Remit Now."
          ],
          [
            "Chat built for the site",
            "A project list, the channel, and a right rail with recent media, a pinned task, and phase progress sit together; urgent updates stand out as a card in the thread."
          ],
          [
            "Support, search first",
            "The support center leads with search, then category cards, a ticket table, direct support options, and quick FAQs."
          ]
        ],
        "palette": [
          "#31312a",
          "#735c00",
          "#ffe394",
          "#f9f6ec"
        ],
        "typography": "Medium-weight sans-serif with large numerals for key figures and small labels for sections.",
        "screens": [
          {
            "src": "assets/images/screens/crextio-dashboard-1.webp",
            "caption": "Budget"
          },
          {
            "src": "assets/images/screens/crextio-dashboard-2.webp",
            "caption": "Timeline and logistics"
          },
          {
            "src": "assets/images/screens/crextio-dashboard-3.webp",
            "caption": "Materials and inventory"
          },
          {
            "src": "assets/images/screens/crextio-dashboard-4.webp",
            "caption": "Site progress"
          },
          {
            "src": "assets/images/screens/crextio-dashboard-5.webp",
            "caption": "Payments"
          },
          {
            "src": "assets/images/screens/crextio-dashboard-6.webp",
            "caption": "Team chat"
          },
          {
            "src": "assets/images/screens/crextio-dashboard-7.webp",
            "caption": "Help and support"
          }
        ]
      }
    },
    {
      "title": "Komali Fertility Ongole – Clinic Website",
      "type": "Website",
      "tag": "Case study",
      "category": "exp",
      "coverImg": "assets/images/covers/komali-fertility.webp",
      "coverBg": "url('assets/images/covers/komali-fertility.webp') top center/cover no-repeat",
      "hasCover": true,
      "overview": "A website for Komali Fertility Ongole, a fertility clinic in Ongole, Andhra Pradesh.",
      "role": "UI/UX Designer",
      "tools": "Figma",
      "process": [
        {
          "title": "Structure",
          "desc": "Five pages (Home, About Us, Our Services, Blog, and Contact Us) share one top navigation with a Book Appointment button."
        },
        {
          "title": "Content hierarchy",
          "desc": "Home leads with a welcome and two actions, then the doctor’s profile, the main treatments, and an appointment request form."
        },
        {
          "title": "Visual direction",
          "desc": "A deep purple and soft pink palette with rounded cards and generous space keeps a sensitive subject calm and reassuring."
        }
      ],
      "caseStudy": {
        "layout": "tl",
        "note": null,
        "brief": "Design brief: a calm, trustworthy website for a fertility clinic that introduces the doctor, explains treatments in plain language, and makes booking an appointment easy.",
        "goals": [
          "Build trust with the doctor’s profile and clear values",
          "Explain treatments simply",
          "Make booking and contact easy"
        ],
        "ia": [
          "Home",
          "About Us",
          "Our Services",
          "Blog",
          "Contact Us",
          "Book Appointment"
        ],
        "flow": [
          "Land on Home",
          "Meet the doctor and see the treatments",
          "Explore Our Services",
          "Read guidance in the Blog",
          "Request an appointment or contact the clinic"
        ],
        "decisions": [
          [
            "Appointment always in reach",
            "A Book Appointment button sits in the navigation on every page, and the Home page ends with a Start Your Journey form."
          ],
          [
            "Trust before treatment",
            "The doctor’s profile, with qualifications and strengths, comes before the treatment cards."
          ],
          [
            "Treatments as simple cards",
            "IVF, IUI, ICSI, and ERA appear as cards with a short description and a Learn more link. The Services page expands them with images and a Specialized Programs grid."
          ],
          [
            "Content that guides",
            "The Blog is a three-column grid of cards with category tags, author names, and Read Article links."
          ],
          [
            "Contact made easy",
            "The Contact page pairs a short form with separate cards for email, phone, and visiting the clinic."
          ]
        ],
        "palette": [
          "#721770",
          "#721770",
          "#edeeef",
          "#f4f2f5"
        ],
        "typography": "Rounded sans-serif in deep purple and soft pink, with generous space to keep a sensitive subject calm and reassuring.",
        "screens": [
          {
            "src": "assets/images/screens/komali-fertility-1.webp",
            "caption": "Home"
          },
          {
            "src": "assets/images/screens/komali-fertility-2.webp",
            "caption": "About Us"
          },
          {
            "src": "assets/images/screens/komali-fertility-3.webp",
            "caption": "Our Services"
          },
          {
            "src": "assets/images/screens/komali-fertility-4.webp",
            "caption": "Blog"
          },
          {
            "src": "assets/images/screens/komali-fertility-5.webp",
            "caption": "Contact Us"
          }
        ]
      }
    },
    {
      "title": "Octopi.health – AI Healthcare Landing Page",
      "type": "Website",
      "tag": "Case study",
      "category": "exp",
      "coverImg": "assets/images/covers/octopi-health.webp",
      "coverBg": "url('assets/images/covers/octopi-health.webp') top center/cover no-repeat",
      "hasCover": true,
      "overview": "A landing page for Octopi.health, an AI healthcare company with products for clinicians, patients, organizations, and students.",
      "role": "UI/UX Designer",
      "tools": "Figma",
      "process": [
        {
          "title": "Structure",
          "desc": "One long page moves from a hero to the four products, the company story, testimonials, and a final call to action."
        },
        {
          "title": "Content hierarchy",
          "desc": "Each section has a small label, a clear heading, and short copy, with a button only where an action is expected."
        },
        {
          "title": "Visual direction",
          "desc": "A glossy gradient shape, soft pastel backgrounds, and black type give a clean, modern healthcare look."
        }
      ],
      "caseStudy": {
        "layout": "tl",
        "note": null,
        "brief": "Design brief: a landing page for an AI healthcare company that explains a family of AI products for clinicians, patients, organizations, and students.",
        "goals": [
          "Explain four products clearly",
          "Build credibility with testimonials and partner logos",
          "Drive demo requests and sign-ups"
        ],
        "ia": [
          "Home",
          "About Us",
          "Services",
          "Contact Us",
          "Request Demo"
        ],
        "flow": [
          "Land on the hero",
          "Read the Unified AI Ecosystem pitch",
          "Explore the four products",
          "Read the story and testimonials",
          "Request a demo or get started"
        ],
        "decisions": [
          [
            "Bold hero",
            "A large headline over a glossy iridescent shape sets a modern tone, with one Get started Today button and a small social-proof card."
          ],
          [
            "Numbered product list",
            "Four products appear as a numbered list with one-line descriptions beside a photo, so each can be scanned in seconds."
          ],
          [
            "Highlighted keywords",
            "Marker-style highlights pick out the key word in each heading."
          ],
          [
            "Story as a card grid",
            "The story is told in a grid of short cards: the challenge, the birth of the company, and the transformation."
          ],
          [
            "Proof before the ask",
            "A testimonial with a rating and arrows, plus a partner logo strip, come before the final call to action."
          ],
          [
            "Dark footer to close",
            "A black footer with a Stay Connected newsletter field, links, and a large wordmark closes the page."
          ]
        ],
        "palette": [
          "#5c47ee",
          "#ffffff",
          "#e7bfe1",
          "#000000"
        ],
        "typography": "Clean sans-serif headings with soft gradient backgrounds and rounded outline buttons.",
        "screens": [
          {
            "src": "assets/images/screens/octopi-health-1.webp",
            "caption": "Final design: full page"
          }
        ]
      }
    },
    {
      "title": "Portfolio Website – Dark Editorial Design",
      "type": "Website",
      "tag": "Case study",
      "category": "exp",
      "coverImg": "assets/images/covers/dark-portfolio.webp",
      "coverBg": "url('assets/images/covers/dark-portfolio.webp') center/cover no-repeat",
      "hasCover": true,
      "overview": "A personal portfolio website with a dark, editorial look, built around large headlines, full-bleed photography, and a simple five-link navigation.",
      "role": "UI/UX Designer",
      "tools": "Figma",
      "process": [
        {
          "title": "Structure",
          "desc": "Seven screens (a splash, Introduction, About Me, Education, Skills, Work Experience, and Project Portfolio) share one navigation bar."
        },
        {
          "title": "Content hierarchy",
          "desc": "Each page opens with a huge headline, followed by short supporting copy and, where useful, a three-column or list layout."
        },
        {
          "title": "Visual direction",
          "desc": "A near-black background, white type, and cool grey photography give a calm, confident editorial tone."
        }
      ],
      "caseStudy": {
        "layout": "wd",
        "note": null,
        "brief": "Design brief: a personal portfolio website that introduces me, my education, skills, experience, and projects in a bold, minimal style.",
        "goals": [
          "Introduce who I am at a glance",
          "Present education, skills, and experience clearly",
          "Lead visitors on to the projects"
        ],
        "ia": [
          "Splash",
          "About Me",
          "Education",
          "Skills",
          "Work Experience",
          "Projects"
        ],
        "flow": [
          "Land on the splash screen",
          "Read the introduction and About Me",
          "Check Education and Skills",
          "Read Work Experience",
          "Explore the Project Portfolio"
        ],
        "decisions": [
          [
            "Oversized headlines",
            "Each page is led by a very large, tightly spaced headline, such as My Education or My Personal Skills, so the topic is clear at once."
          ],
          [
            "One pill navigation",
            "A rounded outline bar with five links sits at the top of every screen, with an underline on the active page."
          ],
          [
            "Photography as texture",
            "Large cropped photos fill the edges of the About, Education, Introduction, and Experience pages and add contrast against the dark background."
          ],
          [
            "Text in columns",
            "Education and Work Experience use three short columns, each with a small heading and a few lines, so details are easy to scan."
          ],
          [
            "Projects as device mockups",
            "The Project Portfolio page pairs a laptop and a phone mockup with an Explore button."
          ]
        ],
        "palette": [
          "#242424",
          "#16181c",
          "#c8cccf",
          "#f4f4f4"
        ],
        "typography": "Large, tightly spaced sans-serif headlines with a rounded geometric sans for body text, in white on near-black.",
        "screens": [
          {
            "src": "assets/images/screens/dark-portfolio-1.webp",
            "caption": "Splash"
          },
          {
            "src": "assets/images/screens/dark-portfolio-2.webp",
            "caption": "About Me"
          },
          {
            "src": "assets/images/screens/dark-portfolio-3.webp",
            "caption": "Introduction"
          },
          {
            "src": "assets/images/screens/dark-portfolio-4.webp",
            "caption": "Education"
          },
          {
            "src": "assets/images/screens/dark-portfolio-5.webp",
            "caption": "Skills"
          },
          {
            "src": "assets/images/screens/dark-portfolio-6.webp",
            "caption": "Work Experience"
          },
          {
            "src": "assets/images/screens/dark-portfolio-7.webp",
            "caption": "Project Portfolio"
          }
        ]
      }
    }
  ],
  "homeProjectIndices": [
    2,
    3,
    5,
    6
  ],
  "services": [
    {
      "title": "UI/UX Design",
      "desc": "Designing clear, accessible interfaces for mobile apps, dashboards, and websites.",
      "bg": "linear-gradient(135deg,#1e3a8a,#0ea5e9)",
      "preview": "Crextio"
    },
    {
      "title": "UX Research",
      "desc": "User interviews, competitive analysis, usability testing, and journey mapping.",
      "bg": "linear-gradient(135deg,#7c2d12,#f59e0b)",
      "preview": "Doctor App"
    },
    {
      "title": "Frontend Development",
      "desc": "Turning designs into responsive pages with HTML, CSS, and JavaScript.",
      "bg": "linear-gradient(135deg,#111827,#6b7280)",
      "preview": "Unos Web Agency"
    },
    {
      "title": "Video Editing",
      "desc": "Editing and polishing videos, from short promos to social reels.",
      "bg": "linear-gradient(135deg,#312e81,#a855f7)",
      "preview": "Video edits"
    },
    {
      "title": "Motion Animation",
      "desc": "Creating motion animations, from promos and app flows to kinetic type. Created using AI and Claude.",
      "bg": "linear-gradient(135deg,#064e3b,#34d399)",
      "preview": "AI + Claude"
    },
    {
      "title": "Thumbnail Design",
      "desc": "Designing eye-catching video thumbnails. Created using AI and Claude.",
      "bg": "linear-gradient(135deg,#7f1d1d,#f59e0b)",
      "preview": "AI + Claude"
    }
  ],
  "experience": [
    {
      "company": "RamScript Private Limited",
      "role": "UI/UX Design Intern",
      "period": "Feb 2026 - May 2026",
      "bg": "linear-gradient(135deg,#1e3a8a,#0ea5e9)",
      "badge": "UI/UX Design"
    },
    {
      "company": "SkillDzire",
      "role": "Frontend Developer Intern",
      "period": "Completed",
      "bg": "linear-gradient(135deg,#111827,#6b7280)",
      "badge": "Frontend"
    }
  ],
  "motionItems": [
    {
      "title": "30 Days, 30 Motion Designs",
      "type": "Motion series",
      "duration": "0:46",
      "aspect": "16/9",
      "poster": "assets/images/motion/motion-01.jpg",
      "videoUrl": null,
      "section": "motion"
    },
    {
      "title": "ChatGPT Promo",
      "type": "Promo animation",
      "duration": "0:33",
      "aspect": "16/9",
      "poster": "assets/images/motion/motion-02.jpg",
      "videoUrl": null,
      "section": "motion"
    },
    {
      "title": "Claude – Voice Echo",
      "type": "Kinetic typography",
      "duration": "0:31",
      "aspect": "16/9",
      "poster": "assets/images/motion/motion-03.jpg",
      "videoUrl": null,
      "section": "motion"
    },
    {
      "title": "Flipkart Animation",
      "type": "Brand animation",
      "duration": "0:18",
      "aspect": "1/1",
      "poster": "assets/images/motion/motion-04.jpg",
      "videoUrl": null,
      "section": "motion"
    },
    {
      "title": "Gemini 3 Intro",
      "type": "Social reel",
      "duration": "0:13",
      "aspect": "16/9",
      "poster": "assets/images/motion/motion-05.jpg",
      "videoUrl": null,
      "section": "motion"
    },
    {
      "title": "Google Promo",
      "type": "Promo animation",
      "duration": "0:26",
      "aspect": "16/9",
      "poster": "assets/images/motion/motion-06.jpg",
      "videoUrl": null,
      "section": "motion"
    },
    {
      "title": "n8n Promo",
      "type": "Kinetic typography",
      "duration": "0:27",
      "aspect": "16/9",
      "poster": "assets/images/motion/motion-07.jpg",
      "videoUrl": null,
      "section": "motion"
    },
    {
      "title": "Rapido Animation",
      "type": "Brand animation",
      "duration": "0:17",
      "aspect": "16/9",
      "poster": "assets/images/motion/motion-08.jpg",
      "videoUrl": null,
      "section": "motion"
    },
    {
      "title": "Android Widgets",
      "type": "UI animation",
      "duration": "0:17",
      "aspect": "1/1",
      "poster": "assets/images/motion/motion-09.jpg",
      "videoUrl": null,
      "section": "motion"
    },
    {
      "title": "Zomato App Flow",
      "type": "App flow animation",
      "duration": "0:13",
      "aspect": "1/1",
      "poster": "assets/images/motion/motion-10.jpg",
      "videoUrl": null,
      "section": "motion"
    },
    {
      "title": "Sunset Landscape",
      "type": "Parallax render",
      "duration": "0:10",
      "aspect": "16/9",
      "poster": "assets/images/motion/motion-11.jpg",
      "videoUrl": null,
      "section": "motion"
    },
    {
      "title": "Sunset Landscape",
      "type": "Breakdown",
      "duration": "0:10",
      "aspect": "9/16",
      "poster": "assets/images/motion/motion-12.jpg",
      "videoUrl": null,
      "section": "motion"
    },
    {
      "title": "Shiva 5",
      "type": "Breakdown",
      "duration": "0:42",
      "aspect": "9/16",
      "poster": "assets/images/motion/motion-13.jpg",
      "videoUrl": null,
      "section": "motion"
    },
    {
      "title": "Shiva 5",
      "type": "Final render",
      "duration": "0:42",
      "aspect": "1440/982",
      "poster": "assets/images/motion/motion-14.jpg",
      "videoUrl": null,
      "section": "motion"
    },
    {
      "title": "Radhe",
      "type": "Breakdown",
      "duration": "0:33",
      "aspect": "9/16",
      "poster": "assets/images/motion/motion-15.jpg",
      "videoUrl": null,
      "section": "motion"
    },
    {
      "title": "Radhe",
      "type": "Final render",
      "duration": "0:33",
      "aspect": "16/9",
      "poster": "assets/images/motion/motion-16.jpg",
      "videoUrl": null,
      "section": "motion"
    },
    {
      "title": "Spider-Man",
      "type": "Making of",
      "duration": "0:22",
      "aspect": "2000/1172",
      "poster": "assets/images/motion/motion-17.jpg",
      "videoUrl": null,
      "section": "ve"
    },
    {
      "title": "Spider-Man",
      "type": "Cinematic edit",
      "duration": "0:20",
      "aspect": "16/9",
      "poster": "assets/images/motion/motion-18.jpg",
      "videoUrl": null,
      "section": "ve"
    },
    {
      "title": "Iron Man",
      "type": "Final edit",
      "duration": "0:36",
      "aspect": "16/9",
      "poster": "assets/images/motion/motion-19.jpg",
      "videoUrl": null,
      "section": "ve"
    },
    {
      "title": "Iron Man",
      "type": "Making of",
      "duration": "0:36",
      "aspect": "2000/1172",
      "poster": "assets/images/motion/motion-20.jpg",
      "videoUrl": null,
      "section": "ve"
    },
    {
      "title": "Krishna",
      "type": "Final render",
      "duration": "1:09",
      "aspect": "16/9",
      "poster": "assets/images/motion/motion-21.jpg",
      "videoUrl": null,
      "section": "motion"
    },
    {
      "title": "Krishna",
      "type": "Breakdown",
      "duration": "1:09",
      "aspect": "9/16",
      "poster": "assets/images/motion/motion-22.jpg",
      "videoUrl": null,
      "section": "motion"
    },
    {
      "title": "Cosmic",
      "type": "Final render",
      "duration": "0:28",
      "aspect": "16/9",
      "poster": "assets/images/motion/motion-23.jpg",
      "videoUrl": null,
      "section": "motion"
    },
    {
      "title": "Cosmic",
      "type": "Breakdown",
      "duration": "0:27",
      "aspect": "9/16",
      "poster": "assets/images/motion/motion-24.jpg",
      "videoUrl": null,
      "section": "motion"
    },
    {
      "title": "Ninespace Studio",
      "type": "Studio intro",
      "duration": "0:19",
      "aspect": "4/3",
      "poster": "assets/images/motion/motion-25.jpg",
      "videoUrl": null,
      "section": "motion"
    },
    {
      "title": "Love Breakup",
      "type": "Video edit",
      "duration": "0:47",
      "aspect": "16/9",
      "poster": "assets/images/motion/motion-26.jpg",
      "videoUrl": null,
      "section": "ve"
    },
    {
      "title": "Ramayana",
      "type": "Video edit",
      "duration": "1:00",
      "aspect": "16/9",
      "poster": "assets/images/motion/motion-27.jpg",
      "videoUrl": null,
      "section": "ve"
    }
  ],
  "homeMotionIndices": [
    1,
    2,
    5,
    3
  ],
  "homeVeIndices": [
    17,
    18,
    25,
    26
  ],
  "allVeIndices": [
    17,
    18,
    25,
    26,
    16,
    19
  ],
  "thumbnails": [
    {
      "title": "How to Use ChatGPT in 35 Mins",
      "category": "Tutorial",
      "src": "assets/images/thumbnails/thumb-01.webp",
      "aspect": "16/9"
    },
    {
      "title": "Daily Tech News",
      "category": "Tech news",
      "src": "assets/images/thumbnails/thumb-02.webp",
      "aspect": "16/9"
    },
    {
      "title": "Big Billion Days Deals",
      "category": "Shopping",
      "src": "assets/images/thumbnails/thumb-03.webp",
      "aspect": "16/9"
    },
    {
      "title": "Antarctica: Hidden Truths",
      "category": "Mystery",
      "src": "assets/images/thumbnails/thumb-04.webp",
      "aspect": "16/9"
    },
    {
      "title": "Dwaraka: The Lost Kingdom",
      "category": "History",
      "src": "assets/images/thumbnails/thumb-05.webp",
      "aspect": "16/9"
    },
    {
      "title": "College Tour",
      "category": "Vlog",
      "src": "assets/images/thumbnails/thumb-06.webp",
      "aspect": "16/9"
    },
    {
      "title": "Epstein Files: What’s Inside?",
      "category": "Documentary",
      "src": "assets/images/thumbnails/thumb-07.webp",
      "aspect": "16/9"
    },
    {
      "title": "The Hidden Truth About Trump and Musk",
      "category": "News explainer",
      "src": "assets/images/thumbnails/thumb-08.webp",
      "aspect": "16/9"
    },
    {
      "title": "Ranabaali Review – Telugu Hook",
      "category": "Movie review",
      "src": "assets/images/thumbnails/thumb-09.webp",
      "aspect": "16/9"
    },
    {
      "title": "Ranabaali Review",
      "category": "Movie review",
      "src": "assets/images/thumbnails/thumb-10.webp",
      "aspect": "16/9"
    }
  ]
};
