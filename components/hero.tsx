"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contato")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-accent font-semibold tracking-wide uppercase text-sm">Excelência Jurídica</p>
              <h2
                className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-primary leading-tight text-balance"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Defendendo seus <span className="text-accent">direitos</span> com expertise e dedicação
              </h2>
              <p className="text-lg text-foreground/80 leading-relaxed text-pretty">
                Escritório de advocacia especializado em{" "}
                <span className="font-semibold text-primary">soluções jurídicas personalizadas</span> para pessoas
                físicas e empresas, com atuação nas principais áreas do direito.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-accent text-white hover:bg-accent/90 text-base font-semibold shadow-lg hover:shadow-xl transition-all"
                onClick={scrollToContact}
              >
                Agende uma Consulta
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  const element = document.getElementById("areas")
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" })
                  }
                }}
                className="text-base border-primary text-primary hover:bg-primary hover:text-white font-semibold transition-all"
              >
                Nossas Áreas
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-2xl ring-2 ring-accent/20">
              <Image
                src="/images/lawyers-team.png"
                alt="Equipe J KA Advogados"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-accent/20 rounded-lg -z-10" />
            <div className="absolute -top-6 -right-6 w-48 h-48 bg-primary/15 rounded-lg -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
