import React, { useState } from "react";
import TypingTitle from "../effects/typing-effect";
import MechanicalKeyboard from "../effects/mechanical-keyboard";
import GlowCard from "../effects/glow-card";
import { useTypewriter } from "../effects/use-typewriter";
import { Link } from "react-scroll";
import {
  FaArrowRight,
  FaCode,
  FaDownload,
  FaWhatsapp,
  FaChevronDown,
} from "react-icons/fa";
import { WHATSAPP_URL } from "../../constants/contact";

const TYPING_WORDS = [
  "¡Hola! Soy Karla Cabañas",
  "React · Next.js · Java",
  "Páginas web a tu medida",
];

const STATS = [
  { value: "3+", label: "años de experiencia" },
  { value: "8+", label: "proyectos publicados" },
];

const STACK = ["React", "Next.js", "TypeScript", "Java", "WebLogic", "AWS", "Tailwind"];

// Animación de entrada escalonada
const fadeUp = (delayMs: number) => ({
  className: "animate-fade-up opacity-0 motion-reduce:animate-none motion-reduce:opacity-100",
  style: { animationDelay: `${delayMs}ms` },
});

const About: React.FC = () => {
  const [isImageLoading, setIsImageLoading] = useState(true);
  const { text, pressed } = useTypewriter(TYPING_WORDS);

  return (
    <section
      id="about"
      className="relative w-full min-h-screen bg-[#07070c] text-white overflow-hidden flex items-center pt-32 pb-24 px-6 md:px-16"
    >
      {/* Grilla de fondo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 100%)",
        }}
      />

      {/* Luces de neón */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-custom-pink/30 blur-[120px] animate-float motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/3 -right-40 w-[32rem] h-[32rem] rounded-full bg-purple-600/25 blur-[140px] animate-float motion-reduce:animate-none"
        style={{ animationDelay: "-4s" }}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 left-1/3 w-[24rem] h-[24rem] rounded-full bg-cyan-500/15 blur-[120px] animate-float motion-reduce:animate-none"
        style={{ animationDelay: "-8s" }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16">
        {/* Texto */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <div {...fadeUp(0)}>
            <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full border border-white/10 bg-white/5 backdrop-blur text-xs md:text-sm text-gray-300 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>
              Disponible para proyectos y oportunidades
            </span>
          </div>

          <h1
            {...fadeUp(100)}
            className={`${fadeUp(100).className} text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight mb-6`}
          >
            Desarrolladora{" "}
            <span className="bg-gradient-to-r from-custom-pink via-purple-400 to-cyan-300 bg-clip-text text-transparent bg-[length:200%_200%] animate-rgb motion-reduce:animate-none">
              Full Stack
            </span>{" "}
            creando webs que impactan
          </h1>

          <div {...fadeUp(200)} className={`${fadeUp(200).className} mb-6`}>
            <TypingTitle text={text} fullText={TYPING_WORDS.join(". ")} />
          </div>

          <p
            {...fadeUp(300)}
            className={`${fadeUp(300).className} text-base md:text-lg leading-relaxed text-gray-400 mb-10 max-w-xl mx-auto md:mx-0`}
          >
            Más de 3 años construyendo productos con{" "}
            <b className="text-white">React y Next.js</b> en el frontend y{" "}
            <b className="text-white">Java + WebLogic</b> en el backend, hoy
            para el sector bancario. También diseño y desarrollo{" "}
            <span className="text-white font-semibold">
              páginas web a medida
            </span>{" "}
            para negocios: rápidas, modernas y fáciles de encontrar en Google.
          </p>

          <div
            {...fadeUp(400)}
            className={`${fadeUp(400).className} flex flex-col sm:flex-row flex-wrap items-center justify-center md:justify-start gap-4 mb-12`}
          >
            <Link
              to="projects"
              smooth={true}
              duration={800}
              offset={-50}
              className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 font-bold text-white bg-gradient-to-r from-custom-pink to-purple-600 shadow-[0_0_30px_rgba(255,105,180,0.45)] hover:shadow-[0_0_45px_rgba(255,105,180,0.7)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            >
              Ver proyectos
              <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 font-bold text-white border border-white/15 bg-white/5 backdrop-blur hover:bg-white/10 hover:border-white/30 hover:-translate-y-0.5 transition-all duration-300"
            >
              <FaWhatsapp className="text-lg text-green-400" />
              Hablemos
            </a>

            <a
              href="/CV-KARLA-CABANAS-2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="CV-Karla-Cabanas-FullStack.pdf"
              className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-custom-pink transition-colors"
            >
              <FaDownload className="text-xs" />
              Descargar CV
            </a>
          </div>

          {/* Números */}
          <dl
            {...fadeUp(500)}
            className={`${fadeUp(500).className} grid grid-cols-2 gap-4 max-w-xs mx-auto md:mx-0 mb-6`}
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="border-l border-white/10 pl-4 text-left">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-2xl md:text-3xl font-extrabold text-white">
                  {stat.value}
                </dd>
                <dd className="text-xs text-gray-500 leading-tight">{stat.label}</dd>
              </div>
            ))}
          </dl>

          {/* Stack */}
          <ul
            {...fadeUp(550)}
            className={`${fadeUp(550).className} flex flex-wrap justify-center md:justify-start gap-2 mb-10`}
          >
            {STACK.map((tech) => (
              <li
                key={tech}
                className="px-3 py-1 rounded-md border border-white/10 bg-white/5 text-xs font-mono text-gray-300"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* Visual */}
        <div
          {...fadeUp(300)}
          className={`${fadeUp(300).className} w-full md:w-1/2 flex flex-col items-center gap-14`}
        >
          <div className="relative flex-shrink-0">
            <GlowCard>
              {isImageLoading && (
                <div className="absolute inset-0 bg-gray-800 animate-pulse"></div>
              )}

              <img
                src="img/profile.jpeg"
                alt="Karla Cabañas"
                onLoad={() => setIsImageLoading(false)}
                className={`w-full h-full object-cover transition-opacity duration-700
                ${isImageLoading ? "opacity-0" : "opacity-100"}
            `}
              />
            </GlowCard>

            <div className="absolute -bottom-4 -left-6 md:-left-10 bg-gray-900/80 backdrop-blur-md border border-white/10 p-3 rounded-xl shadow-xl z-20 flex items-center gap-3">
              <div className="bg-custom-pink/15 p-2 rounded-lg text-custom-pink font-mono text-xl">
                <FaCode />
              </div>
              <div className="text-left">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider font-mono">
                  Role
                </p>
                <p className="text-sm font-bold text-white font-mono">
                  Full Stack Eng.
                </p>
              </div>
            </div>
          </div>

          <div className="hidden lg:block">
            <MechanicalKeyboard pressed={pressed} />
          </div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <Link
        to="skills"
        smooth={true}
        duration={800}
        aria-label="Ir a la siguiente sección"
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-500 hover:text-custom-pink transition-colors cursor-pointer animate-bounce motion-reduce:animate-none"
      >
        <FaChevronDown />
      </Link>
    </section>
  );
};

export default About;
