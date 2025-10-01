"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Phone, MapPin } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contato" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-accent font-semibold tracking-wide uppercase text-sm mb-4">Entre em Contato</p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-primary mb-6 text-balance"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Estamos prontos para <span className="text-accent">ajudar você</span>
          </h2>
          <p className="text-lg text-foreground/70 leading-relaxed">
            Agende uma consulta e descubra como podemos{" "}
            <span className="font-semibold text-primary">defender seus direitos</span> com excelência.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            <Card className="border-primary/20 bg-card hover:border-accent hover:shadow-lg transition-all group">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-4 group-hover:from-accent/20 group-hover:to-primary/20 transition-all">
                  <Phone className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
                </div>
                <h3 className="font-semibold text-primary mb-2">Telefone</h3>
                <p className="text-foreground/70 text-sm">(11) 9999-9999</p>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-card hover:border-accent hover:shadow-lg transition-all group">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-4 group-hover:from-accent/20 group-hover:to-primary/20 transition-all">
                  <Mail className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
                </div>
                <h3 className="font-semibold text-primary mb-2">E-mail</h3>
                <p className="text-foreground/70 text-sm">contato@jkaadvogados.com.br</p>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-card hover:border-accent hover:shadow-lg transition-all group">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-4 group-hover:from-accent/20 group-hover:to-primary/20 transition-all">
                  <MapPin className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
                </div>
                <h3 className="font-semibold text-primary mb-2">Endereço</h3>
                <p className="text-foreground/70 text-sm">Uberaba, Minas Gerais</p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="lg:col-span-2 border-primary/20 bg-card shadow-lg">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-semibold text-primary">
                      Nome Completo
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Seu nome"
                      required
                      className="bg-background border-primary/20 focus:border-accent"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-primary">
                      E-mail
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="seu@email.com"
                      required
                      className="bg-background border-primary/20 focus:border-accent"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-semibold text-primary">
                    Telefone
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(11) 99999-9999"
                    required
                    className="bg-background border-primary/20 focus:border-accent"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-primary">
                    Mensagem
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Descreva brevemente sua necessidade jurídica..."
                    rows={6}
                    required
                    className="bg-background resize-none border-primary/20 focus:border-accent"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-accent text-white hover:bg-accent/90 font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  Enviar Mensagem
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
