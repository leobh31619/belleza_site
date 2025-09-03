import { Phone, MapPin, Clock } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-card shadow-soft">
      {/* Top bar with contact info */}
      <div className="bg-nude-light border-b border-nude">
        <div className="container mx-auto px-4 py-2">
          <div className="flex justify-between items-center text-sm text-muted-foreground">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>(11) 99999-9999</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Jardins, São Paulo</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>Seg - Sex: 9h às 19h | Sáb: 9h às 17h</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="font-serif text-2xl font-semibold text-foreground">
            Essência da Pele
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="/" className="text-foreground hover:text-primary transition-elegant font-medium">
              Início
            </a>
            <a href="/tratamentos" className="text-foreground hover:text-primary transition-elegant font-medium">
              Tratamentos
            </a>
            <a href="/jornada" className="text-foreground hover:text-primary transition-elegant font-medium">
              Sua Jornada
            </a>
            <a href="/sobre" className="text-foreground hover:text-primary transition-elegant font-medium">
              Sobre Nós
            </a>
            <a href="/contato" className="text-foreground hover:text-primary transition-elegant font-medium">
              Contato
            </a>
          </nav>

          <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-accent transition-elegant font-medium shadow-elegant">
            Agendar Consulta
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;