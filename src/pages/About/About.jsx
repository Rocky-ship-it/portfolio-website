import HeroImg from "../../assets/images/hero.jpeg";
import OlovaLogo from "../../assets/images/favicon.ico";

export default function About() {
  return (
    <>
      <section id="about" className="py-16 md:py-32 text-white bg-[#04081A]">
        <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
          {/* Heading */}
          <h2 className="relative z-10 max-w-xl text-4xl font-medium lg:text-5xl text-white">
            AI & Full Stack Developer | Innovator | Problem Solver
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 md:gap-12 lg:gap-24">
            {/* Left side image */}
            <div className="relative mb-6 sm:mb-0">
              <div className="bg-linear-to-b aspect-76/59 relative rounded-2xl p-px from-zinc-300 to-transparent">
                <img
                  src={HeroImg}
                  className="rounded-[15px] shadow block"
                  alt="portfolio illustration"
                  width={1207}
                  height={929}
                />
              </div>
            </div>

            {/* Right side content */}
            <div className="relative space-y-4">
              <p className="text-white">
                Hello! I'm{" "}
                <span className="font-bold text-white">Radhakrishnan</span>, a
                passionate AI & Full Stack Developer, currently pursuing{" "}
                <span className="font-bold text-white">
                  B.Tech in Artificial Intelligence & Data Science
                </span>
                . I enjoy building intelligent web applications, modern user
                interfaces, and AI-powered solutions that make an impact.
              </p>

              <p className="text-white">
                My goal is to grow as a skilled software developer and AI
                engineer, creating scalable, user-friendly applications that
                solve real-world problems. I'm also preparing for placements to
                secure a high-paying role in a reputed company where I can
                contribute and learn continuously.
              </p>

              <div className="pt-6">
                <blockquote className="border-l-4 border-gray-300 pl-4">
                  <p className="text-white">
                    I believe technology and AI can shape the future. I'm a
                    lifelong learner, always motivated to explore new tools,
                    frameworks, and ideas to bring innovations to life and
                    create real value.
                  </p>

                  <div className="mt-6 space-y-3">
                    <cite className="block font-medium text-white">
                      — Radhakrishnan V
                    </cite>
                    <div className="flex items-center gap-2">
                      <img
                        className="h-5 w-fit"
                        src={OlovaLogo}
                        alt="Logo"
                        height="20"
                        width="auto"
                      />
                      <span className="text-white">
                        AI & Full Stack Developer
                      </span>
                    </div>
                  </div>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
