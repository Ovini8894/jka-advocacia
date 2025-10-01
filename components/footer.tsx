export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
              J KA Advogados
            </h3>
            <p className="text-primary-foreground/80 leading-relaxed">
              Escritório de advocacia comprometido com a excelência e a defesa dos seus direitos.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Áreas de Atuação</h4>
            <ul className="space-y-2 text-primary-foreground/80 text-sm">
              <li>Previdência</li>
              <li>Cível</li>
              <li>Trabalho</li>
              <li>Tributário</li>
              <li>Empresas</li>
              <li>Consumidor</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <ul className="space-y-2 text-primary-foreground/80 text-sm">
              <li>(11) 9999-9999</li>
              <li>contato@jkaadvogados.com.br</li>
              <li>São Paulo, SP</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} J KA Advogados. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
