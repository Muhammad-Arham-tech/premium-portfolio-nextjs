"use client";

import { motion } from "framer-motion";

const skills = [
  { category: "Frontend", items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"] },
  { category: "Backend", items: ["Node.js", "PHP (8.2)", "SQL", "MariaDB", "REST APIs"] },
  { category: "Specialized", items: ["Manifest V3 Extensions", "Web Scrapers", "n8n Automations", "Architecture"] },
  { category: "Management", items: ["Project Management", "Agile Workflows", "Business-Tech Alignment", "Ops Optimization"] },
];

export default function ExpertiseSection() {
  return (
    <section id="expertise" className="py-24 bg-slate-900/30">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Tech Arsenal</h2>
          <div className="w-20 h-1 bg-emerald-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skillGroup, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass p-6 rounded-2xl"
            >
              <h3 className="text-xl font-semibold text-emerald-400 mb-4">{skillGroup.category}</h3>
              <ul className="space-y-3">
                {skillGroup.items.map((item, j) => (
                  <li key={j} className="flex items-center text-slate-300 font-medium">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-3 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
