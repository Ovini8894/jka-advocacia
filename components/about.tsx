import { CheckCircle2 } from "lucide-react"

const values = [
  "Compromisso com a ética e transparência",
  "Atendimento personalizado e humanizado",
  "Experiência em casos complexos",
  "Atuação estratégica e resultados efetivos",
]

export function About() {
  return (
    <section id="sobre" className="py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="text-accent font-semibold tracking-wide uppercase text-sm mb-4">Sobre Nós</p>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-primary mb-6 text-balance"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Advocacia de <span className="text-accent">excelência</span> ao seu alcance
            </h2>
            <div className="space-y-4 text-foreground/75 leading-relaxed">
              <p>
                O escritório <span className="font-semibold text-primary">J KA Advogados</span> foi fundado com o
                propósito de oferecer serviços jurídicos de alta qualidade, aliando{" "}
                <span className="font-semibold text-accent">conhecimento técnico</span>, experiência prática e
                atendimento humanizado.
              </p>
              <p>
                Nossa equipe é formada por profissionais especializados e comprometidos em defender os interesses de
                nossos clientes com <span className="font-semibold text-primary">dedicação, ética e estratégia</span>,
                buscando sempre as melhores soluções para cada caso.
              </p>
              <p>
                Acreditamos que o direito deve ser acessível e compreensível, por isso mantemos uma{" "}
                <span className="font-semibold text-accent">comunicação clara e transparente</span> em todas as etapas
                do processo.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-primary to-primary/90 text-primary-foreground p-8 rounded-lg shadow-xl">
              <h3
                className="text-2xl font-serif font-bold mb-4 text-white"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Nossos Valores
              </h3>
              <ul className="space-y-4">
                {values.map((value, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 flex-shrink-0 mt-0.5 text-accent" />
                    <span className="leading-relaxed text-white">{value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-accent/10 to-accent/5 p-6 rounded-lg text-center border border-accent/20">
                <div className="text-4xl font-bold text-accent mb-2">15+</div>
                <div className="text-sm text-primary font-medium">Anos de Experiência</div>
              </div>
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-6 rounded-lg text-center border border-primary/20">
                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                <div className="text-sm text-primary font-medium">Casos Resolvidos</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
