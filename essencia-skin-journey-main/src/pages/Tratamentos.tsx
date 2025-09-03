import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, Clock, Users, Award } from "lucide-react";
import facialImage from "@/assets/treatment-facial.jpg";
import laserImage from "@/assets/treatment-laser.jpg";
import bodyImage from "@/assets/treatment-body.jpg";

const treatments = [
  {
    category: "Tratamentos Faciais",
    image: facialImage,
    description: "Cuidados especializados para renovar e rejuvenescer a pele do rosto",
    treatments: [
      {
        name: "Harmonização Facial",
        description: "Tratamentos com botox e preenchimentos para resultados naturais",
        duration: "45-60 min",
        sessions: "1-3 sessões"
      },
      {
        name: "Peeling Químico",
        description: "Renovação celular para pele mais jovem e luminosa",
        duration: "30-45 min",
        sessions: "3-6 sessões"
      },
      {
        name: "Hidratação Profunda",
        description: "Nutrição intensiva para todos os tipos de pele",
        duration: "60 min",
        sessions: "4-8 sessões"
      },
      {
        name: "Limpeza de Pele Premium",
        description: "Remoção profunda de impurezas com tecnologia avançada",
        duration: "90 min",
        sessions: "Mensal"
      }
    ]
  },
  {
    category: "Tratamentos Corporais",
    image: bodyImage,
    description: "Modelagem e cuidados especializados para o corpo",
    treatments: [
      {
        name: "Criolipólise",
        description: "Redução de gordura localizada sem cirurgia",
        duration: "60-90 min",
        sessions: "1-3 sessões"
      },
      {
        name: "Drenagem Linfática",
        description: "Desintoxicação e redução de inchaço",
        duration: "60 min",
        sessions: "8-12 sessões"
      },
      {
        name: "Massagem Modeladora",
        description: "Modelagem corporal e melhora da circulação",
        duration: "60 min",
        sessions: "10-15 sessões"
      },
      {
        name: "Tratamento Anticelulite",
        description: "Protocolo completo para reduzir a celulite",
        duration: "45 min",
        sessions: "12-20 sessões"
      }
    ]
  },
  {
    category: "Laser e Tecnologia",
    image: laserImage,
    description: "Tratamentos avançados com equipamentos de última geração",
    treatments: [
      {
        name: "Laser IPL",
        description: "Clareamento de manchas e rejuvenescimento",
        duration: "30-45 min",
        sessions: "4-8 sessões"
      },
      {
        name: "Radiofrequência",
        description: "Firmeza e elasticidade da pele",
        duration: "45-60 min",
        sessions: "6-10 sessões"
      },
      {
        name: "Microagulhamento",
        description: "Estímulo de colágeno e renovação celular",
        duration: "60 min",
        sessions: "4-6 sessões"
      },
      {
        name: "Depilação a Laser",
        description: "Remoção definitiva de pelos indesejados",
        duration: "15-60 min",
        sessions: "6-12 sessões"
      }
    ]
  }
];

const Tratamentos = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 gradient-nude">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-5xl font-bold mb-6">Nossos Tratamentos</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Descubra nossa gama completa de tratamentos personalizados, desenvolvidos para atender suas necessidades específicas com excelência e segurança
          </p>
          <Button variant="luxury" size="lg">
            <a href="/jornada" className="flex items-center gap-2">
              Descobrir Meu Tratamento Ideal
              <ArrowRight className="w-5 h-5" />
            </a>
          </Button>
        </div>
      </section>

      {/* Treatments Sections */}
      {treatments.map((category, index) => (
        <section key={category.category} className={`py-20 ${index % 2 === 0 ? 'bg-background' : 'bg-nude-light'}`}>
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative overflow-hidden rounded-2xl shadow-elegant">
                  <img 
                    src={category.image} 
                    alt={category.category}
                    className="w-full h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-foreground/20"></div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <h2 className="font-serif text-3xl font-bold">{category.category}</h2>
                  </div>
                </div>
              </div>

              <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <h2 className="font-serif text-4xl font-semibold mb-4">{category.category}</h2>
                <p className="text-lg text-muted-foreground mb-8">{category.description}</p>

                <div className="space-y-4">
                  {category.treatments.map((treatment) => (
                    <Card key={treatment.name} className="p-6 hover:shadow-elegant transition-all">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="font-semibold text-lg">{treatment.name}</h3>
                        <Button variant="ghost" size="sm">
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </div>
                      <p className="text-muted-foreground mb-4">{treatment.description}</p>
                      <div className="flex gap-6 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>{treatment.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          <span>{treatment.sessions}</span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Why Choose Us */}
      <section className="py-20 bg-foreground text-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-semibold mb-4">Por que Escolher Nossos Tratamentos?</h2>
            <p className="text-lg text-background/80 max-w-2xl mx-auto">
              Combinamos tecnologia de ponta com expertise profissional para resultados seguros e eficazes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-background/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-background" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-4">Profissionais Certificados</h3>
              <p className="text-background/80">
                Equipe altamente qualificada com certificações nacionais e internacionais
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-background/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-background" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-4">Atendimento Personalizado</h3>
              <p className="text-background/80">
                Cada protocolo é desenvolvido especificamente para suas necessidades
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-background/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-background" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-4">Resultados Garantidos</h3>
              <p className="text-background/80">
                Acompanhamento completo até você alcançar os resultados desejados
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-nude">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl font-semibold mb-6">
            Pronta para Começar sua Transformação?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Agende uma avaliação gratuita e descubra qual protocolo é ideal para você
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="luxury" size="lg">
              Agendar Avaliação Gratuita
            </Button>
            <Button variant="elegant" size="lg">
              <a href="/jornada">Fazer Consulta Online</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Tratamentos;