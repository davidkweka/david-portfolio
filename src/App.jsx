//  Empty links stay hidden.
const EMAIL = "mailto:davidkwekamail@gmail.com";
const GITHUB = "";
const LINKEDIN = "";

// Projects to add later
// { title: "Name", year: "2027", text: "One line about it", href: "https://...", link: "site.com" }
const projects = [];

const education = [
  { title: "National Institute of Transport", year: "2025", text: "Bachelor of Computer Science" },
];

const skills = [
  "React, JavaScript and Tailwind CSS",
  "Node.js, Express and Python",
  "MongoDB and SQL",
  "Advanced Networking",
  "Windows and Linux administration",
  "IT support and hardware repair",
];

const A = ({ href, children }) => (
  <a href={href} className="underline underline-offset-2 hover:opacity-60">{children}</a>
);

function Heading({ children }) {
  return <h2 className="mb-8 text-[28px] leading-9">{children}</h2>;
}

function Cards({ id, title, items }) {
  return (
    <section id={id} className="mt-[70px]">
      <Heading>{title}</Heading>
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.title} className="rounded-xl bg-[#F5F5F5] px-3.5 py-3.5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg leading-7">{item.title}</h3>
              <span className="rounded-md bg-[#FAFAF9] px-1.5">{item.year}</span>
            </div>
            <p className="mt-1">{item.text}</p>
            {item.href && (
              <a href={item.href} className="mt-2 inline-block hover:underline">{item.link} →</a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen px-3 pt-3 sm:px-[60px] sm:pt-24">
      <div className="min-h-screen rounded-t-xl bg-[#FAFAF9] px-6 pt-14 pb-20">
        <main className="mx-auto max-w-[483px]">
          <img src="/me.jpg" alt="David Kweka" className="size-[158px] rounded-full" />

          <h1 className="mt-8 text-2xl leading-8 sm:text-[28px] sm:leading-[35px]">
            Hey, I’m David Kweka.<br />
            I’m a software developer &amp; IT specialist based in Dar es Salaam, TZ.
          </h1>

          <p className="mt-8">
            Right now, I’m at Computer Center Tanzania, helping customers with
            software and networking solutions. I also keep building my{" "}
            <A href="#skills">skills</A> on the foundation of my{" "}
            <A href="#education">computer science degree</A>
            {GITHUB && <>, and I share my code on <A href={GITHUB}>GitHub</A></>}
            {LINKEDIN && <>. You can also find me on <A href={LINKEDIN}>LinkedIn</A></>}.
          </p>

          <a href={EMAIL} className="mt-8 inline-block hover:underline">Get in touch →</a>

          {projects.length > 0 && <Cards title="Projects" items={projects} />}
          <Cards id="education" title="Education" items={education} />

          <section id="skills" className="mt-[94px]">
            <Heading>Skills</Heading>
            <ul className="border-t border-neutral-500">
              {skills.map((skill) => (
                <li key={skill} className="border-b border-neutral-500 py-3.5">{skill}</li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
}
