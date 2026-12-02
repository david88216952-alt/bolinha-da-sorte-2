"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Trophy,
  HelpCircle,
  Home,
  Flame,
  ArrowRight,
} from "lucide-react";
import BrandLogo from "./BrandLogo";

const MAIN_SITE_URL = "https://bolinha-da-sorte-1.onrender.com";

export default function Header() {
  const pathname = usePathname();

  // Todos os links do menu navegam apenas dentro da própria Landing Page
  const desktopNavLinks = [
    { href: "/", label: "Início" },
    { href: pathname === "/" ? "#campanhas" : "/#campanhas", label: "Campanhas" },
    { href: pathname === "/" ? "#como-funciona" : "/#como-funciona", label: "Como Funciona" },
    { href: pathname === "/" ? "#ganhadores" : "/#ganhadores", label: "Ganhadores" },
    { href: pathname === "/" ? "#duvidas" : "/#duvidas", label: "Dúvidas" },
  ];

  // 4 Links rápidos na linha secundária mobile (< 640px) — todos na Landing Page
  const mobileNavLinks = [
    { href: "/", label: "Início", icon: Home },
    { href: pathname === "/" ? "#campanhas" : "/#campanhas", label: "Campanhas", icon: Flame },
    { href: pathname === "/" ? "#ganhadores" : "/#ganhadores", label: "Ganhadores", icon: Trophy },
    { href: pathname === "/" ? "#duvidas" : "/#duvidas", label: "Dúvidas", icon: HelpCircle },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-colors duration-200">
      {/* Barra Superior Principal Translúcida (Dark Mode Permanente, Sem Login) */}
      <div className="w-full bg-[#000000]/90 backdrop-blur-xl border-b border-neutral-800/80 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
          {/* 1. Logotipo Oficial Bolinha da Sorte */}
          <BrandLogo href="/" size="md" />

          {/* 2. Menu Desktop e Tablet (>= 640px) */}
          <nav className="hidden sm:flex items-center gap-1 sm:gap-2 md:gap-4">
            {desktopNavLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-xs md:text-sm font-medium transition-colors px-2.5 py-1.5 rounded-full ${
                    active
                      ? "text-[#10B981] font-bold bg-emerald-950/40"
                      : "text-neutral-300 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* 3. Único botão que abre o Site Oficial */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href={MAIN_SITE_URL}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#10B981] hover:bg-[#0E7A3E] text-white font-extrabold text-xs transition-all shadow-sm active:scale-95"
            >
              <span>Acessar Site</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Linha Secundária Mobile (< 640px): 4 Links Visíveis na Landing Page */}
      <div className="sm:hidden w-full bg-[#000000]/95 backdrop-blur-md border-b border-neutral-800/80 px-2 py-1.5">
        <div className="grid grid-cols-4 text-center">
          {mobileNavLinks.map((link) => {
            const active = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`flex flex-col items-center justify-center py-1 rounded-lg text-[10px] font-bold transition-colors ${
                  active
                    ? "text-[#10B981]"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                <Icon className="w-3.5 h-3.5 mb-0.5" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}
