"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import {
  Github,
  Linkedin,
  ExternalLink,
  Code2,
  Database,
  Terminal,
  Send,
  GraduationCap,
  Server,
  Bot,
  ChevronDown,
} from "lucide-react";
import { motion, easeOut } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Toaster, toast } from "sonner";
import Image from "next/image";
import { sendMessage } from "./actions";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export default function Portfolio() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    async function fetchProjects() {
      const { data } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false });

      // set empty array when data is null/undefined
      setProjects(data ?? []);
      setLoading(false);
    }
    fetchProjects();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const promise = sendMessage(formData);

    toast.promise(promise, {
      loading: "Enviando sua mensagem...",
      success: (data) => {
        if (!data.success) throw new Error(data.error);
        (e.target as HTMLFormElement).reset();
        return "Mensagem enviada com sucesso! Em breve entrarei em contato.";
      },
      error: "Ocorreu um erro ao enviar. Tente novamente.",
    });

    try {
      await promise;
    } catch {}
    setIsSubmitting(false);
  }

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: easeOut },
    },
  };

  const staggerContainer = {
    visible: { transition: { staggerChildren: 0.1 } },
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 selection:bg-indigo-500/30 selection:text-indigo-200 font-sans overflow-x-hidden">
      <Toaster position="top-center" theme="dark" richColors />

      <div className="fixed inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="fixed inset-0 z-0 bg-gradient-to-tr from-indigo-500/10 via-transparent to-purple-500/10 rounded-full blur-3xl opacity-30 animate-pulse"></div>

      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed w-full z-50 bg-[#050505]/80 backdrop-blur-xl border-b border-white/5"
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
            Guilherme
          </span>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            {["Sobre", "Skills", "Projetos", "Contato"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-indigo-400 transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-500 transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>
        </div>
      </motion.nav>

      <section
        id="sobre"
        className="relative z-10 pt-32 pb-20 px-4 min-h-screen flex flex-col justify-center items-center"
      >
        <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full blur opacity-40 group-hover:opacity-75 transition duration-500"></div>
            <div className="relative w-40 h-40 rounded-full overflow-hidden border-2 border-white/10 p-1 bg-[#050505]">
              <Image
                src="/profile.jpg"
                alt="Guilherme"
                width={160}
                height={160}
                className="rounded-full object-cover w-full h-full"
                priority
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-xs font-bold tracking-wider text-indigo-300 uppercase bg-indigo-500/10 rounded-full border border-indigo-500/20 backdrop-blur-sm"
          >
            <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></span>
            Fullstack Developer
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-5xl md:text-8xl font-bold mb-6 tracking-tight text-white"
          >
            Eu sou o{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">
              Guilherme
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-2xl md:text-3xl font-light text-slate-400 mb-8 h-12"
          >
            Especialista em{" "}
            <TypeAnimation
              sequence={[
                "React & Next.js",
                1500,
                "Python & Dados",
                1500,
                "Automação Discord",
                1500,
                "Banco de Dados",
                1500,
              ]}
              wrapper="span"
              speed={50}
              className="font-semibold text-indigo-400"
              repeat={Infinity}
            />
          </motion.div>

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-lg text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Estudante de ADS na <strong>Fatec</strong>. Transformo problemas
            complexos em código elegante. Focado em criar ecossistemas digitais
            robustos e escaláveis.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#projects"
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] flex items-center justify-center gap-2"
            >
              <Code2 className="w-5 h-5" /> Ver Portfolio
            </a>
            <div className="flex gap-4 justify-center">
              <a
                href="https://github.com/guimts16"
                target="_blank"
                className="p-4 bg-white/5 hover:bg-white/10 rounded-xl transition border border-white/10 text-white hover:scale-105"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                className="p-4 bg-white/5 hover:bg-white/10 rounded-xl transition border border-white/10 text-white hover:scale-105"
              >
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 animate-bounce text-slate-600"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* --- Education Section --- */}
      <section className="relative z-10 py-16 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center gap-8 p-8 rounded-2xl bg-gradient-to-r from-indigo-900/20 to-transparent border border-indigo-500/20"
          >
            <div className="p-5 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 shadow-inner shadow-indigo-500/20">
              <GraduationCap className="w-12 h-12 text-indigo-400" />
            </div>
            <div className="text-center md:text-left space-y-2">
              <h3 className="text-2xl font-bold text-white">
                Análise e Desenvolvimento de Sistemas
              </h3>
              <p className="text-indigo-400 font-medium tracking-wide">
                FATEC - Faculdade de Tecnologia de São Paulo
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-2">
                <span className="px-3 py-1 text-xs bg-indigo-500/10 text-indigo-300 rounded border border-indigo-500/20">
                  3º Semestre
                </span>
                <span className="px-3 py-1 text-xs bg-indigo-500/10 text-indigo-300 rounded border border-indigo-500/20">
                  Engenharia de Software
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="skills" className="relative z-10 py-24">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-16 text-center text-white"
          >
            Tech Stack
          </motion.h2>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              {
                icon: Code2,
                label: "Frontend",
                desc: "React, Next.js, Tailwind",
                color: "text-cyan-400",
              },
              {
                icon: Server,
                label: "Backend",
                desc: "Node.js, Express, Python",
                color: "text-green-400",
              },
              {
                icon: Database,
                label: "Database",
                desc: "SQLServer, MySQL",
                color: "text-yellow-400",
              },
              {
                icon: Bot,
                label: "Automação",
                desc: "Discord.js, Bots, Integração com IA's",
                color: "text-indigo-400",
              },
            ].map((skill, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="p-6 bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/[0.05] hover:border-indigo-500/30 transition group"
              >
                <div
                  className={`p-3 w-fit rounded-lg bg-white/5 mb-4 group-hover:scale-110 transition duration-300`}
                >
                  <skill.icon className={`w-8 h-8 ${skill.color}`} />
                </div>
                <h3 className="text-lg font-bold mb-2 text-white">
                  {skill.label}
                </h3>
                <p className="text-slate-400 text-sm">{skill.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section
        id="projects"
        className="relative z-10 py-24 px-4 bg-gradient-to-b from-[#050505] to-[#0a0a0a]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Projetos Selecionados
              </h2>
              <p className="text-slate-400">
                Um pouco do que tenho construído recentemente.
              </p>
            </div>
            <a
              href="https://github.com/guimts16"
              target="_blank"
              className="px-4 py-2 text-sm bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white transition flex items-center gap-2"
            >
              Github Completo <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              [1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-96 bg-white/5 rounded-2xl animate-pulse"
                ></div>
              ))
            ) : projects.length > 0 ? (
              projects.map((project: any, index: number) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden group hover:border-indigo-500/30 transition-all duration-500 hover:shadow-[0_0_30px_rgba(79,70,229,0.1)] flex flex-col"
                >
                  <div className="h-52 bg-[#0a0a0a] relative overflow-hidden">
                    {project.image_url ? (
                      <img
                        src={project.image_url}
                        alt={project.title}
                        className="object-cover w-full h-full opacity-70 group-hover:opacity-100 group-hover:scale-105 transition duration-500"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-slate-700 bg-grid-white/[0.05]">
                        <Code2 className="w-12 h-12" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent"></div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold mb-2 text-white group-hover:text-indigo-400 transition">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 text-sm mb-6 line-clamp-3 leading-relaxed flex-1">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech_stack?.map((tech: string) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider bg-indigo-500/10 text-indigo-300 rounded border border-indigo-500/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-4 pt-4 border-t border-white/5 mt-auto">
                      <a
                        href={project.repo_url || "https://github.com/guimts16"}
                        target="_blank"
                        className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition group/link"
                      >
                        <Github className="w-4 h-4 group-hover/link:text-indigo-400 transition" />{" "}
                        Código
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))
            ) : (
              <p className="text-slate-500">Conectando ao banco de dados...</p>
            )}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="relative z-10 py-24 border-t border-white/5 bg-[#050505]"
      >
        <div className="max-w-xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-white/[0.03] to-transparent p-8 rounded-3xl border border-white/10 backdrop-blur-sm"
          >
            <h2 className="text-3xl font-bold mb-2 text-center text-white">
              Vamos trabalhar juntos?
            </h2>
            <p className="text-center text-slate-500 mb-8 text-sm">
              Mande uma mensagem. Você recebe a resposta e eu recebo o alerta no
              Discord!
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">
                    Nome
                  </label>
                  <input
                    name="name"
                    type="text"
                    required
                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition placeholder:text-slate-700"
                    placeholder="Seu nome"
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">
                    Email
                  </label>
                  <input
                    name="email"
                    type="email"
                    required
                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition placeholder:text-slate-700"
                    placeholder="seu@email.com"
                    disabled={isSubmitting}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">
                  Mensagem
                </label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition placeholder:text-slate-700"
                  placeholder="Sobre o que vamos conversar?"
                  disabled={isSubmitting}
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-600/50 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition shadow-lg shadow-indigo-500/25 hover:scale-[1.02] active:scale-[0.98]"
              >
                {isSubmitting ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                  <>
                    {" "}
                    <Send className="w-4 h-4" /> Enviar Mensagem{" "}
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <footer className="py-8 text-center text-slate-700 text-sm relative z-10 bg-[#050505]">
        <p>
          © {new Date().getFullYear()} Guilherme. Todos os direitos reservados.
        </p>
      </footer>
    </div>
  );
}
