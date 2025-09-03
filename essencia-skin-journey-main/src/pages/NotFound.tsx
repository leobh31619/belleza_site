import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <div className="flex-1 flex items-center justify-center bg-nude-light">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="font-serif text-8xl font-bold text-primary mb-4">404</div>
          <h1 className="font-serif text-3xl font-semibold mb-4">Página não encontrada</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Ops! A página que você está procurando não existe ou foi movida.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="luxury" size="lg">
              <a href="/">Voltar ao Início</a>
            </Button>
            <Button variant="elegant" size="lg">
              <a href="/jornada">Iniciar Jornada</a>
            </Button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default NotFound;
