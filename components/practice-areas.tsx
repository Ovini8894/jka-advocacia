import { Card, CardContent } from "@/components/ui/card"
import { Scale, Briefcase, Users, Building2, ShoppingCart, Landmark } from "lucide-react"

const areas = [
  {
    icon: Landmark,
    title: "Previdência",
    description: "Aposentadorias, pensões, benefícios por incapacidade e revisões de benefícios previdenciários.",
  },
  {
    icon: Scale,
    title: "Cível",
    description: "Contratos, responsabilidade civil, direito de família, sucessões e ações indenizatórias.",
  },
  {
    icon: Briefcase,
    title: "Trabalho",
    description: "Defesa de direitos trabalhistas, rescisões, acordos e assessoria preventiva para empresas.",
  },
  {
    icon: Building2,
    title: "Tributário",
    description: "Planejamento tributário, recuperação de créditos e defesa em processos fiscais.",
  },
  {
    icon: Users,
    title: "Empresas",
    description: "Constituição societária, contratos empresariais, compliance e governança corporativa.",
  },
  {
    icon: ShoppingCart,
    title: "Consumidor",
    description: "Defesa dos direitos do consumidor, ações contra práticas abusivas e indenizações.",
  },
]

export function PracticeAreas() {
  return (
    <section id="areas" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-accent font-semibold tracking-wide uppercase text-sm mb-4">Áreas de Atuação</p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-primary mb-6 text-balance"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Soluções jurídicas <span className="text-accent">completas</span> para suas necessidades
          </h2>
          <p className="text-lg text-foreground/70 leading-relaxed">
            Atuamos com <span className="font-semibold text-primary">excelência</span> nas principais áreas do direito,
            oferecendo assessoria especializada e personalizada.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {areas.map((area, index) => {
            const Icon = area.icon
            return (
              <Card
                key={index}
                className="border-primary/20 hover:border-accent hover:shadow-xl transition-all duration-300 bg-card group"
              >
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-6 group-hover:from-accent/20 group-hover:to-primary/20 transition-all">
                    <Icon className="w-7 h-7 text-primary group-hover:text-accent transition-colors" />
                  </div>
                  <h3
                    className="text-xl font-serif font-bold text-primary mb-3 group-hover:text-accent transition-colors"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {area.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">{area.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
