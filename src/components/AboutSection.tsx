"use client";

import { motion } from "framer-motion";
import { User, Briefcase, GraduationCap } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-emerald-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-slate-300 text-lg leading-relaxed"
          >
            <p>
              With a solid foundation in computer science and extensive hands-on experience, I bridge the critical gap between technical feasibility and business objectives.
            </p>
            <p>
              As a Project Manager at BuyVuy and a Senior Full-Stack Developer, my unique hybrid profile allows me to architect robust applications while ensuring they perfectly align with operational workflows and market needs.
            </p>
            <p>
              I don't just write code—I build scalable systems designed to drive business growth.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid gap-4"
          >
            {[
              {
                icon: <GraduationCap className="w-6 h-6 text-emerald-400" />,
                title: "Academic Edge",
                desc: "Bachelor of Science in Computer Science (BSCS)",
              },
              {
                icon: <Briefcase className="w-6 h-6 text-emerald-400" />,
                title: "Leadership",
                desc: "Project Manager at BuyVuy (Operations & Tech)",
              },
              {
                icon: <User className="w-6 h-6 text-emerald-400" />,
                title: "Development",
                desc: "Senior Full-Stack Developer",
              },
            ].map((item, i) => (
              <div key={i} className="glass p-6 rounded-2xl flex items-start gap-4 hover:border-emerald-500/50 transition-colors">
                <div className="p-3 rounded-xl bg-emerald-500/10">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                  <p className="text-slate-400 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
