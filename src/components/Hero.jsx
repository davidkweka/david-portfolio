import {
  ArrowUpRight,
  Download,
  MapPin,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import profilePhoto from "../assets/Head_Photo_NoBG.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="
        mx-auto flex min-h-screen max-w-7xl
        items-center px-6 pb-20 pt-32
      "
    >
      <div className="grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-16">

        {/* LEFT CONTENT */}
        <div className="relative z-10">


          {/* Introduction */}
          <p
            className="
              mb-4 text-sm font-medium uppercase
              tracking-[0.3em] text-gray-500
              dark:text-gray-400
            "
          >
            Hello, I'm David Kweka
          </p>

          {/* Main Heading */}
          <h1
            className="
              mb-6 text-5xl font-bold
              leading-[1.1] tracking-tight
              sm:text-6xl xl:text-7xl
            "
          >
            IT Specialist
            <br />

            <span className="text-gray-400 dark:text-gray-500">
              & Software
              <br />
              Developer.
            </span>
          </h1>

          {/* Description */}
          <p
            className="
              mb-8 max-w-lg text-base
              leading-8 text-gray-600
              dark:text-gray-400
            "
          >
            I build modern web applications and reliable technology
            solutions. With expertise in the MERN stack, Python,
            networking, and systems administration, I bridge the
            gap between software development and IT infrastructure.
          </p>

          {/* Action Buttons */}
          <div className="mb-10 flex flex-wrap gap-4">

            {/* Projects Button */}
            <a
              href="#projects"
              className="
                flex items-center gap-2
                rounded-full bg-black
                px-6 py-3 text-sm font-medium
                text-white
                transition-all duration-300
                hover:-translate-y-1
                hover:bg-emerald-600
                dark:bg-white dark:text-black
                dark:hover:bg-emerald-500
                dark:hover:text-white
              "
            >
              Explore My Work
              <ArrowUpRight size={18} />
            </a>

            {/* Download CV Button */}
            <a
              href="/David_Kweka_CV.pdf"
              download="David_Kweka_CV.pdf"
              className="
                flex items-center gap-2
                rounded-full border
                border-gray-300 px-6 py-3
                text-sm font-medium
                transition-all duration-300
                hover:-translate-y-1
                hover:border-emerald-500
                dark:border-white/20
              "
            >
              Download CV
              <Download size={18} />
            </a>

          </div>

          {/* Location and Social Links */}
          <div className="flex flex-wrap items-center gap-6">

            {/* Location */}
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <MapPin size={16} />
              <span>Dar es Salaam, Tanzania</span>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4">

              {/* GitHub */}
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="
                  text-xl transition-all duration-300
                  hover:-translate-y-1
                  hover:text-emerald-500
                "
              >
                <FaGithub size={22} />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="
                  text-xl transition-all duration-300
                  hover:-translate-y-1
                  hover:text-emerald-500
                "
              >
                <FaLinkedin size={22} />
              </a>

            </div>
          </div>
        </div>

        {/* RIGHT CONTENT — PROFILE PHOTO */}
        <div className="relative mx-auto w-full max-w-xl lg:mx-0">

          {/* Decorative Glow */}
          <div
            className="
              pointer-events-none absolute
              -right-4 -top-4
              h-40 w-40 rounded-full
              bg-emerald-500/20 blur-3xl
            "
          />

          {/* Main Photo Card */}
          <div
            className="
              relative aspect-square
              overflow-hidden rounded-3xl
              border border-gray-200
              bg-gradient-to-br
              from-gray-100 to-gray-300
              dark:border-white/10
              dark:from-[#202020]
              dark:to-[#101010]
            "
          >

            {/* Background Accent */}
            <div
              className="
                absolute inset-0
                bg-gradient-to-br
                from-emerald-500/10
                via-transparent
                to-transparent
              "
            />

            {/* Decorative Circle */}
            <div
              className="
                absolute left-1/2 top-1/2
                h-[75%] w-[75%]
                -translate-x-1/2 -translate-y-1/2
                rounded-full
                border border-gray-300/50
                dark:border-white/10
              "
            />

            {/* Profile Image */}
            <img
              src={profilePhoto}
              alt="David Kweka"
              className="
                absolute inset-0 z-10
                h-full w-full
                object-contain object-bottom
                transition-transform duration-700
                hover:scale-105
              "
            />

            {/* Tech Stack Card */}
            <div
              className="
                absolute bottom-5 left-5 right-5
                z-20 rounded-2xl
                border border-white/20
                bg-white/80 p-5
                shadow-xl backdrop-blur-xl
                dark:bg-black/60
              "
            >
              <p
                className="
                  mb-2 text-xs uppercase
                  tracking-widest text-gray-500
                  dark:text-gray-400
                "
              >
                Tech Stack
              </p>

              <p className="text-sm font-medium text-gray-900 dark:text-white">
                React · Node.js · MongoDB · Python · SQL
              </p>
            </div>

          </div>

          {/* Floating Decorative Element */}
          <div
            className="
              pointer-events-none absolute
              -bottom-4 -left-4
              h-28 w-28 rounded-full
              bg-emerald-500/10 blur-3xl
            "
          />

        </div>

      </div>
    </section>
  );
}
