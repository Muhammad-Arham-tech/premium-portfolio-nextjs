"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Database, CodeSquare, LayoutDashboard } from "lucide-react";

const projects = [
  {
    title: "The Health Bay (Pharmacy POS)",
    category: "Full-Stack Architecture",
    description: "Complex DB architecture with FEFO (First Expire, First Out) inventory logic. Built to handle massive concurrent transactions securely.",
    icon: <Database className="w-6 h-6" />,
    colSpan: "md:col-span-2",
  },
  {
    title: "Custom Web Scrapers",
    category: "Manifest V3 Data Automation",
    description: "Data automation tools built as Chrome extensions to scrape, parse, and structure dynamic web data automatically.",
    icon: <CodeSquare className="w-6 h-6" />,
    colSpan: "md:col-span-1",
  },
  {
    title: "BuyVuy Operations",
    category: "Internal Tooling & Workflows",
    description: "Technical solutions architected to optimize store workflows, manage internal operations, and streamline e-commerce fulfillment.",
    icon: <LayoutDashboard className="w-6 h-6" />,
    colSpan: "md:col-span-3",
  }
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Case Studies</h2>
          <div className="w-20 h-1 bg-emerald-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`glass p-8 rounded-3xl group cursor-pointer hover:bg-slate-800/50 transition-all ${project.colSpan}`}
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  {project.icon}
                </div>
                <ArrowUpRight className="w-6 h-6 text-slate-500 group-hover:text-emerald-400 transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">{project.title}</h3>
              <p className="text-emerald-500/80 text-sm font-medium mb-4">{project.category}</p>
              <p className="text-slate-400 leading-relaxed">
                {project.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
