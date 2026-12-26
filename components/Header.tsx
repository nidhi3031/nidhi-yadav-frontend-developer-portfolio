"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [["Home", "home"], ["Work", "work"], ["About", "about"], ["Skills", "skills"], ["Contact", "contact"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-night/10 bg-snow/90 backdrop-blur">
      <div className="flex h-16 items-center justify-between px-5 md:px-10">
        <a href="#home" className="text-lg font-semibold tracking-tight">Nidhi Yadav</a>
        <nav aria-label="Main" className="hidden gap-8 md:flex">
          {links.map(([l, id]) => <a key={id} href={`#${id}`} className="text-sm decoration-flame decoration-2 underline-offset-8 hover:underline">{l}</a>)}
        </nav>
        <button className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav aria-label="Mobile" initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden md:hidden">
            {links.map(([l, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="big block border-t border-night/10 px-5 py-4 text-3xl">{l}</a>)}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
