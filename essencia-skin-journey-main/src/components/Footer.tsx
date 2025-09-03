import { Instagram, Facebook, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="font-serif text-2xl font-semibold mb-4">Essência da Pele</h3>
            <p className="text-background/80 mb-6 leading-relaxed">
              Sua pele, nossa inspiração. Resultados que transformam.
              <br />
              Tratamentos personalizados com tecnologia de ponta e atendimento exclusivo.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-background/60 hover:text-background transition-elegant">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-background/60 hover:text-background transition-elegant">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-background/60 hover:text-background transition-elegant">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Tratamentos</h4>
            <ul className="space-y-3 text-background/80">
              <li><a href="/tratamentos" className="hover:text-background transition-elegant">Tratamentos Faciais</a></li>
              <li><a href="/tratamentos" className="hover:text-background transition-elegant">Tratamentos Corporais</a></li>
              <li><a href="/tratamentos" className="hover:text-background transition-elegant">Laser e Tecnologia</a></li>
              <li><a href="/jornada" className="hover:text-background transition-elegant">Consulta Personalizada</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <div className="space-y-3 text-background/80">
              <p>Rua Oscar Freire, 123<br />Jardins, São Paulo</p>
              <p>(11) 99999-9999</p>
              <p>contato@essenciadapele.com.br</p>
              <p className="text-sm">
                Seg - Sex: 9h às 19h<br />
                Sáb: 9h às 17h
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center text-background/60">
          <p>&copy; 2024 Essência da Pele. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;