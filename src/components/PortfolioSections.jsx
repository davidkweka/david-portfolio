import {
  ArrowUpRight,
  Code2,
  Database,
  Server,
  Monitor,
  Network,
  Wrench,
  Mail,
  MapPin,
  GraduationCap,
  BriefcaseBusiness,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Software Development",
    description:
      "Building responsive web applications and full-stack solutions using modern technologies.",
  },
  {
    icon: Network,
    title: "Networking & Infrastructure",
    description:
      "Network configuration, connectivity troubleshooting, and infrastructure maintenance.",
  },
  {
    icon: Server,
    title: "Systems Administration",
    description:
      "Windows and Linux administration, user management, and system configuration.",
  },
  {
    icon: Wrench,
    title: "IT Support",
    description:
      "Hardware diagnostics, computer maintenance, software troubleshooting, and technical assistance.",
  },
];

const skills = [
  {
    title: "Frontend Development",
    icon: Monitor,
    items: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    icon: Code2,
    items: ["Node.js", "Express.js", "Python", "REST APIs"],
  },
  {
    title: "Databases",
    icon: Database,
    items: ["MongoDB", "SQL"],
  },
  {
    title: "IT & Infrastructure",
    icon: Server,
    items: [
      "Windows",
      "Linux",
      "Networking",
      "Systems Administration",
      "Hardware Troubleshooting",
    ],
  },
];

const experience = [
  {
    role: "IT Intern",
    company: "Braeburn Dar es Salaam",
    period: "Nov 2025 – Jul 2026",
    description:
      "Provided technical support, maintained ICT equipment, assisted with network troubleshooting, and supported Google Workspace and school management systems.",
  },
  {
    role: "Repair Technician",
    company: "Express Computer Shop",
    period: "Jul 2025 – Nov 2025",
    description:
      "Diagnosed and repaired computers, installed operating systems, replaced hardware components, and assisted customers with technical solutions.",
  },
  {
    role: "Ward IT Supervisor",
    company: "Tanzania National Population and Housing Census",
    period: "Sep 2022 – Oct 2022",
    description:
      "Supported census personnel, maintained field devices, and troubleshot software and hardware issues.",
  },
];

const projects = [
  {
    number: "01",
    title: "Personal Portfolio",
    category: "Web Development",
    description:
      "A responsive personal portfolio built with React, Tailwind CSS, and Vite, featuring dark and light themes.",
    technologies: ["React", "Tailwind", "Vite"],
  },
  {
    number: "02",
    title: "Networking & VLAN Lab",
    category: "Networking",
    description:
      "A practical networking lab exploring VLAN configuration, IP addressing, routing, and network troubleshooting.",
    technologies: ["Networking", "VLANs", "Routing"],
  },
  {
    number: "03",
    title: "Linux Homelab",
    category: "Systems Administration",
    description:
      "A personal learning environment for Linux administration, networking, virtualization, and self-hosted technologies.",
    technologies: ["Linux", "Networking", "Homelab"],
  },
  {
    number: "04",
    title: "Odoo Development Environment",
    category: "Software Development",
    description:
      "A development environment for learning Odoo customization, Python-based business applications, and ERP development.",
    technologies: ["Python", "Odoo", "Git"],
  },
];

function SectionHeading({ label, title, description }) {
  return (
    <div className="mb-12">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
        {label}
      </p>

      <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="max-w-2xl leading-8 text-gray-600 dark:text-gray-400">
          {description}
        </p>
      )}
    </div>
  );
}

export default function PortfolioSections() {
  return (
    <>
      {/* SERVICES */}
      <section
        id="services"
        className="scroll-mt-24 border-t border-gray-200 py-24 dark:border-white/10"
      >
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="What I Do"
            title="My Services"
            description="Combining software development and IT expertise to create practical, reliable technology solutions."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="group rounded-2xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-emerald-500 dark:border-white/10 dark:bg-[#171717]"
                >
                  <Icon
                    size={30}
                    className="mb-8 text-emerald-500"
                  />

                  <h3 className="mb-4 text-lg font-semibold">
                    {service.title}
                  </h3>

                  <p className="text-sm leading-7 text-gray-600 dark:text-gray-400">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="scroll-mt-24 bg-gray-100 py-24 dark:bg-[#111111]"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <SectionHeading
              label="Get To Know Me"
              title="About Me"
            />

            <p className="mb-6 leading-8 text-gray-600 dark:text-gray-400">
              I'm David Kweka, an IT Specialist and Software Developer
              based in Dar es Salaam, Tanzania.
            </p>

            <p className="mb-6 leading-8 text-gray-600 dark:text-gray-400">
              I hold a Bachelor of Computer Science from the National
              Institute of Transport. My background combines software
              development with hands-on experience in IT support,
              computer networking, and systems administration.
            </p>

            <p className="leading-8 text-gray-600 dark:text-gray-400">
              I'm comfortable working with the MERN stack and Python,
              with knowledge of SQL. I also enjoy exploring Linux,
              homelabbing, cybersecurity, and emerging technologies.
            </p>
          </div>

          <div className="space-y-5">
            <div className="rounded-2xl border border-gray-200 bg-white p-7 dark:border-white/10 dark:bg-[#1a1a1a]">
              <GraduationCap className="mb-4 text-emerald-500" size={30} />

              <h3 className="mb-2 text-xl font-semibold">
                Bachelor of Computer Science
              </h3>

              <p className="text-gray-500">
                National Institute of Transport
              </p>

              <p className="mt-2 text-sm text-gray-500">
                2022 – 2025
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-7 dark:border-white/10 dark:bg-[#1a1a1a]">
              <MapPin className="mb-4 text-emerald-500" size={30} />

              <h3 className="mb-2 text-xl font-semibold">
                Based in Tanzania
              </h3>

              <p className="text-gray-500">
                Dar es Salaam, Tanzania
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="scroll-mt-24 py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="My Expertise"
            title="Technical Skills"
            description="Technologies and tools I use across software development and IT infrastructure."
          />

          <div className="grid gap-5 sm:grid-cols-2">
            {skills.map((category) => {
              const Icon = category.icon;

              return (
                <div
                  key={category.title}
                  className="rounded-2xl border border-gray-200 bg-white p-8 dark:border-white/10 dark:bg-[#171717]"
                >
                  <div className="mb-6 flex items-center gap-4">
                    <Icon className="text-emerald-500" size={28} />

                    <h3 className="text-xl font-semibold">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-gray-200 bg-gray-100 px-4 py-2 text-sm dark:border-white/10 dark:bg-[#252525]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="scroll-mt-24 bg-gray-100 py-24 dark:bg-[#111111]"
      >
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
            Get In Touch
          </p>

          <h2 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl">
            Let's Work Together.
          </h2>

          <p className="mx-auto mb-10 max-w-xl leading-8 text-gray-600 dark:text-gray-400">
            Have a project, opportunity, or technical challenge?
            I'd love to hear from you.
          </p>

          <a
            href="mailto:davidkwekamail@gmail.com"
            className="inline-flex items-center gap-3 rounded-full bg-black px-8 py-4 font-medium text-white transition hover:bg-emerald-600 dark:bg-white dark:text-black"
          >
            <Mail size={20} />
            Send Me an Email
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-200 py-8 dark:border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm text-gray-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} David Kweka. All rights reserved.
          </p>

          <p>
            Built with React & Tailwind CSS.
          </p>
        </div>
      </footer>
    </>
  );
}
