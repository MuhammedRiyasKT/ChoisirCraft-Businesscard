"use client"

import {
  Mail,
  Phone,
  Linkedin,
  Instagram,
  Facebook,
  Globe,
  Code2,
  ShoppingCart,
  Palette,
  Zap,
  ArrowRight,
} from "lucide-react"
import { useEffect, useState } from "react"
import dynamic from "next/dynamic"

const AnimatedBackground = dynamic(() => import("@/components/animated-background"), { ssr: false })
const ThreeDCard = dynamic(() => import("@/components/three-d-card"), { ssr: false })

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const services = [
    { icon: Code2, label: "Web & App Development" },
    { icon: Zap, label: "ERP Systems" },
    { icon: ShoppingCart, label: "E-Commerce Solutions" },
    { icon: Palette, label: "Poster Designing" },
  ]

  const socialLinks = [
    {
      icon: Instagram,
      href: "https://www.instagram.com/choisir_craft?utm_source=qr&igsh=cW5wYjFyeHVmeTJu",
      label: "Instagram",
    },
    { icon: Facebook, href: "https://www.facebook.com/share/1AK6fhhVZK/", label: "Facebook" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/choisir-craft-a23a72389?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", label: "LinkedIn" },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900 flex items-center justify-center p-4 md:p-8 overflow-hidden relative">
      <AnimatedBackground mousePosition={mousePosition} />

      <div className="w-full max-w-2xl relative z-10">
        <div
          className={`relative transition-all duration-1000 transform ${
            isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
          style={{
            perspective: "1000px",
            transform: isLoaded
              ? `rotateX(${(mousePosition.y - window.innerHeight / 2) * 0.01}deg) rotateY(${(mousePosition.x - window.innerWidth / 2) * 0.01}deg)`
              : "none",
          }}
        >
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/20 hover:border-white/40 transition-all duration-500">
            {/* Header Section with Animated Gradient */}
            <div className="relative h-40 md:h-48 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 overflow-hidden group">
              <div className="absolute inset-0 opacity-20">
                <svg className="w-full h-full" viewBox="0 0 400 300" preserveAspectRatio="none">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" opacity="0.3" />
                    </pattern>
                  </defs>
                  <rect width="400" height="300" fill="url(#grid)" />
                  <circle cx="100" cy="80" r="60" fill="white" opacity="0.05" className="animate-pulse" />
                  <circle
                    cx="300"
                    cy="200"
                    r="80"
                    fill="white"
                    opacity="0.05"
                    className="animate-pulse"
                    style={{ animationDelay: "1s" }}
                  />
                </svg>
              </div>

              <div className="absolute inset-0">
                <div
                  className="absolute top-4 left-8 w-16 h-16 border-2 border-white/30 rounded-lg animate-spin"
                  style={{ animationDuration: "8s" }}
                ></div>
                <div
                  className="absolute bottom-6 right-12 w-20 h-20 border-2 border-white/20 rounded-full animate-spin"
                  style={{ animationDuration: "12s", animationDirection: "reverse" }}
                ></div>
              </div>

              {/* Logo and Company Name */}
              <div className="relative h-full flex items-center justify-center">
                <div className="text-center">
                  <div
  className="inline-block mb-3 animate-bounce"
  style={{ animationDelay: "0.2s" }}
>
 <div
  className="w-20 h-20 md:w-20 md:h-20 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center shadow-lg border border-white/30 hover:bg-white/30 transition-all duration-300 group-hover:scale-110 overflow-hidden"
>
  <img
    src="/logo.jpg"
    alt="logo"
    className="w-full h-full object-cover rounded-lg"
  />
</div>

</div>

                  <h1
                    className="text-white font-bold text-3xl md:text-4xl tracking-tight animate-fade-in-up"
                    style={{ animationDelay: "0.3s" }}
                  >
                    CHOISIR CRAFT
                  </h1>
                  <p
                    className="text-white/70 text-sm md:text-base mt-1 animate-fade-in-up"
                    style={{ animationDelay: "0.4s" }}
                  >
                    Digital Excellence
                  </p>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="p-6 md:p-8 space-y-6 bg-gradient-to-b from-white/5 to-white/10">
              <div
                className={`transition-all duration-1000 transform ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                style={{ transitionDelay: "0.2s" }}
              >
                <h2 className="text-white font-bold text-lg mb-2 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
                  ABOUT US
                </h2>
                <p
                  className="text-white/70 text-sm md:text-base leading-relaxed animate-fade-in-up"
                  style={{ animationDelay: "0.6s" }}
                >
                  We are dedicated to delivering digital excellence. With a focus on web and app development, we craft
                  innovative solutions that drive your success. Our expertise extends to ERP solutions for streamlined
                  operations and e-commerce platforms for seamless online experiences.
                </p>
              </div>

              <div
                className={`transition-all duration-1000 transform ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                style={{ transitionDelay: "0.4s" }}
              >
                <h3
                  className="text-white font-bold text-sm mb-3 uppercase tracking-wide animate-fade-in-up"
                  style={{ animationDelay: "0.7s" }}
                >
                  Services
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {services.map((service, idx) => {
                    const Icon = service.icon
                    return (
                      <div
                        key={idx}
                        className="bg-white/10 backdrop-blur-md rounded-xl p-3 flex items-center gap-2 hover:bg-white/20 transition-all duration-300 hover:scale-105 cursor-pointer group border border-white/10 hover:border-white/30 animate-fade-in-up"
                        style={{ animationDelay: `${0.8 + idx * 0.1}s` }}
                      >
                        <Icon className="w-5 h-5 text-emerald-300 group-hover:scale-110 transition-transform" />
                        <span className="text-xs md:text-sm font-semibold text-white/90">{service.label}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div
                className={`transition-all duration-1000 transform ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                style={{ transitionDelay: "0.6s" }}
              >
                <h3
                  className="text-white font-bold text-sm mb-3 uppercase tracking-wide animate-fade-in-up"
                  style={{ animationDelay: "1s" }}
                >
                  Get in Touch
                </h3>
                <div className="space-y-2">
                  <a
                    href="mailto:choisircraft@gmail.com"
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all duration-300 group border border-white/10 hover:border-white/30 animate-fade-in-up"
                    style={{ animationDelay: "1.1s" }}
                  >
                    <Mail className="w-5 h-5 text-emerald-300 group-hover:scale-110 transition-transform" />
                    <span className="text-sm text-white/90 group-hover:text-white font-medium">
                      choisircraft@gmail.com
                    </span>
                  </a>
                  <a
                    href="tel:+919495257093"
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all duration-300 group border border-white/10 hover:border-white/30 animate-fade-in-up"
                    style={{ animationDelay: "1.2s" }}
                  >
                    <Phone className="w-5 h-5 text-emerald-300 group-hover:scale-110 transition-transform" />
                    <span className="text-sm text-white/90 group-hover:text-white font-medium">+91 94952 57093</span>
                  </a>
                  <a
                    href="https://choisircraft.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all duration-300 group border border-white/10 hover:border-white/30 animate-fade-in-up"
                    style={{ animationDelay: "1.3s" }}
                  >
                    <Globe className="w-5 h-5 text-emerald-300 group-hover:scale-110 transition-transform" />
                    <span className="text-sm text-white/90 group-hover:text-white font-medium">choisircraft.com</span>
                  </a>
                </div>
              </div>

              <div
                className={`transition-all duration-1000 transform ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                style={{ transitionDelay: "0.8s" }}
              >
                <h3
                  className="text-white font-bold text-sm mb-3 uppercase tracking-wide animate-fade-in-up"
                  style={{ animationDelay: "1.4s" }}
                >
                  Follow Us
                </h3>
                <div className="flex gap-3">
                  {socialLinks.map((social, idx) => {
                    const Icon = social.icon
                    return (
                      <a
                        key={idx}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white hover:shadow-lg hover:shadow-emerald-500/50 hover:scale-110 transition-all duration-300 group border border-white/20 hover:border-white/40 animate-fade-in-up"
                        title={social.label}
                        style={{ animationDelay: `${1.5 + idx * 0.1}s` }}
                      >
                        <Icon className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      </a>
                    )
                  })}
                </div>
              </div>

              <div
                className={`transition-all duration-1000 transform ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                style={{ transitionDelay: "1s" }}
              >
                <a
                  href="https://choisircraft.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-600 hover:via-teal-600 hover:to-cyan-600 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/50 hover:scale-105 text-center block group border border-white/20 hover:border-white/40 animate-fade-in-up flex items-center justify-center gap-2"
                  style={{ animationDelay: "1.8s" }}
                >
                  View Our Portfolio
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`text-center mt-6 transition-all duration-1000 transform ${isLoaded ? "opacity-100" : "opacity-0"}`}
          style={{ transitionDelay: "1.2s" }}
        >
          <p className="text-white/50 text-xs md:text-sm">© 2025 Choisir Craft. Crafting Digital Excellence.</p>
        </div>
      </div>
    </main>
  )
}
