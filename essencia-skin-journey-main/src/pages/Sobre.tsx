import { Users, Award, Heart, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Sobre = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 gradient-nude">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-5xl font-bold mb-6">Sobre a Essência da Pele</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Há mais de 10 anos transformando vidas através de tratamentos estéticos personalizados e tecnologia de ponta
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-4xl font-semibold mb-6">Nossa História</h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  A Essência da Pele nasceu de um sonho: democratizar o acesso a tratamentos estéticos de alta qualidade, 
                  oferecendo resultados excepcionais em um ambiente acolhedor e sofisticado.
                </p>
                <p>
                  Fundada em 2014, nossa clínica se destacou rapidamente no cenário da estética em São Paulo, 
                  sempre priorizando a individualidade de cada cliente e a busca constante pela excelência.
                </p>
                <p>
                  Hoje, somos referência em tratamentos personalizados, combinando técnicas tradicionais 
                  comprovadas com as mais modernas tecnologias disponíveis no mercado mundial.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/20 to-luxury/20 rounded-2xl p-8 h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="font-serif text-6xl font-bold text-primary mb-4">10+</div>
                  <p className="text-lg font-semibold">Anos de Excelência</p>
                  <p className="text-muted-foreground">Transformando vidas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-nude-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-semibold mb-4">Nossos Valores</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Princípios que nos guiam em cada atendimento e tratamento
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="p-8 text-center hover:shadow-elegant transition-all">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-4">Cuidado Genuíno</h3>
              <p className="text-muted-foreground">
                Cada cliente é único e merece atenção personalizada e carinhosa
              </p>
            </Card>

            <Card className="p-8 text-center hover:shadow-elegant transition-all">
              <div className="w-16 h-16 bg-luxury/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-luxury" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-4">Excelência</h3>
              <p className="text-muted-foreground">
                Busca constante pela perfeição em todos os aspectos do nosso serviço
              </p>
            </Card>

            <Card className="p-8 text-center hover:shadow-elegant transition-all">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-4">Confiança</h3>
              <p className="text-muted-foreground">
                Relacionamentos duradouros baseados em transparência e resultados
              </p>
            </Card>

            <Card className="p-8 text-center hover:shadow-elegant transition-all">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-4">Inovação</h3>
              <p className="text-muted-foreground">
                Sempre atualizados com as últimas tendências e tecnologias
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-semibold mb-4">Nossa Equipe</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Profissionais altamente qualificados dedicados ao seu bem-estar e beleza
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 text-center hover:shadow-elegant transition-all">
              <div className="w-32 h-32 bg-gradient-to-br from-primary/20 to-luxury/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Users className="w-16 h-16 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">Dra. Ana Paula Silva</h3>
              <p className="text-primary font-medium mb-4">Fundadora & Dermatologista</p>
              <p className="text-muted-foreground text-sm">
                Especialista em Dermatologia Estética com 15 anos de experiência. 
                Formada pela USP com pós-graduação em Medicina Estética.
              </p>
            </Card>

            <Card className="p-8 text-center hover:shadow-elegant transition-all">
              <div className="w-32 h-32 bg-gradient-to-br from-luxury/20 to-secondary/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Users className="w-16 h-16 text-luxury" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">Carla Mendes</h3>
              <p className="text-luxury font-medium mb-4">Esteticista Sênior</p>
              <p className="text-muted-foreground text-sm">
                Especialista em tratamentos faciais e corporais, com certificações 
                internacionais em radiofrequência e laser.
              </p>
            </Card>

            <Card className="p-8 text-center hover:shadow-elegant transition-all">
              <div className="w-32 h-32 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Users className="w-16 h-16 text-accent" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">Juliana Costa</h3>
              <p className="text-accent font-medium mb-4">Consultora de Beleza</p>
              <p className="text-muted-foreground text-sm">
                Especialista em análise de pele e desenvolvimento de protocolos 
                personalizados para cada tipo de necessidade.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Clinic Environment */}
      <section className="py-20 bg-nude-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-semibold mb-4">Nosso Ambiente</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Um espaço projetado para proporcionar conforto, privacidade e tranquilidade
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Salas Privativas</h3>
                  <p className="text-muted-foreground">
                    Ambientes exclusivos para garantir sua privacidade e conforto durante os tratamentos
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-luxury/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-luxury" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Recepção Acolhedora</h3>
                  <p className="text-muted-foreground">
                    Espaço elegante e relaxante onde você se sente em casa desde a chegada
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Equipamentos Modernos</h3>
                  <p className="text-muted-foreground">
                    Tecnologia de ponta importada para garantir os melhores resultados
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-luxury/10 rounded-2xl p-8 flex items-center justify-center">
              <div className="text-center">
                <div className="font-serif text-4xl font-bold text-primary mb-4">500m²</div>
                <p className="text-lg font-semibold mb-2">Espaço Completo</p>
                <p className="text-muted-foreground">
                  Localizado no coração dos Jardins, com estacionamento próprio e fácil acesso
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-foreground text-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl font-semibold mb-6">
            Conheça Nosso Espaço
          </h2>
          <p className="text-lg text-background/80 mb-8 max-w-2xl mx-auto">
            Agende uma visita e descubra pessoalmente o ambiente acolhedor da Essência da Pele
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="luxury" size="lg" className="bg-background text-foreground hover:bg-background/90">
              Agendar Visita
            </Button>
            <Button variant="elegant" size="lg" className="border-background/20 text-background hover:bg-background/10">
              <a href="/contato">Entre em Contato</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Sobre;