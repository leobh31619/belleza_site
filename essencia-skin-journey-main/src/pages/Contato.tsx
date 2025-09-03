import { MapPin, Phone, Clock, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Contato = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 gradient-nude">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-5xl font-bold mb-6">Entre em Contato</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Estamos aqui para esclarecer suas dúvidas e ajudar você a escolher o melhor tratamento
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-3xl font-semibold mb-6">Informações de Contato</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Nossa equipe está pronta para atendê-la com toda atenção e carinho que você merece.
                </p>
              </div>

              <div className="space-y-6">
                <Card className="p-6 hover:shadow-elegant transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Endereço</h3>
                      <p className="text-muted-foreground">
                        Rua Oscar Freire, 123 - Jardins<br />
                        São Paulo, SP - CEP: 01426-001
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 hover:shadow-elegant transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-luxury/10 rounded-full flex items-center justify-center">
                      <Phone className="w-6 h-6 text-luxury" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Telefone</h3>
                      <p className="text-muted-foreground">
                        (11) 99999-9999<br />
                        (11) 3333-3333
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 hover:shadow-elegant transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                      <Mail className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">E-mail</h3>
                      <p className="text-muted-foreground">
                        contato@essenciadapele.com.br<br />
                        agendamento@essenciadapele.com.br
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 hover:shadow-elegant transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                      <Clock className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Horário de Funcionamento</h3>
                      <p className="text-muted-foreground">
                        Segunda a Sexta: 9h às 19h<br />
                        Sábado: 9h às 17h<br />
                        Domingo: Fechado
                      </p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Social & WhatsApp */}
              <div className="pt-6">
                <h3 className="font-semibold text-lg mb-4">Redes Sociais</h3>
                <div className="flex gap-4">
                  <Button variant="elegant" size="sm" className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </Button>
                  <Button variant="elegant" size="sm">
                    Instagram
                  </Button>
                  <Button variant="elegant" size="sm">
                    Facebook
                  </Button>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="p-8 shadow-elegant">
              <h2 className="font-serif text-3xl font-semibold mb-6">Envie uma Mensagem</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Nome Completo</label>
                    <Input placeholder="Seu nome completo" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Telefone</label>
                    <Input placeholder="(11) 99999-9999" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">E-mail</label>
                  <Input type="email" placeholder="seu@email.com" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Assunto</label>
                  <Input placeholder="Qual o motivo do contato?" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Mensagem</label>
                  <Textarea 
                    placeholder="Conte-nos sobre suas necessidades e como podemos ajudar..."
                    className="min-h-32"
                  />
                </div>

                <div className="pt-4">
                  <Button variant="luxury" size="lg" className="w-full">
                    Enviar Mensagem
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-nude-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-semibold mb-4">Nossa Localização</h2>
            <p className="text-lg text-muted-foreground">
              Localizada no coração dos Jardins, com fácil acesso e estacionamento próprio
            </p>
          </div>

          <div className="bg-card rounded-2xl overflow-hidden shadow-elegant">
            <div className="aspect-video bg-gradient-to-br from-primary/10 to-luxury/10 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                <p className="text-lg font-semibold mb-2">Mapa Interativo</p>
                <p className="text-muted-foreground">
                  Rua Oscar Freire, 123 - Jardins, São Paulo
                </p>
                <Button variant="luxury" size="sm" className="mt-4">
                  Ver no Google Maps
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-semibold mb-4">Perguntas Frequentes</h2>
            <p className="text-lg text-muted-foreground">
              Esclarecemos as dúvidas mais comuns sobre nossos tratamentos
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold text-lg mb-3">Como agendar uma consulta?</h3>
              <p className="text-muted-foreground">
                Você pode agendar através do telefone (11) 99999-9999, WhatsApp, ou preenchendo nosso 
                formulário de contato. Também oferecemos consultas online através da nossa jornada personalizada.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-lg mb-3">A primeira consulta é gratuita?</h3>
              <p className="text-muted-foreground">
                Sim! Oferecemos uma avaliação gratuita onde analisamos suas necessidades e 
                desenvolvemos um protocolo personalizado para seus objetivos.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-lg mb-3">Vocês atendem convênios?</h3>
              <p className="text-muted-foreground">
                Nossos tratamentos são particulares, mas oferecemos diversas formas de pagamento 
                e parcelamento para facilitar seu acesso aos cuidados estéticos.
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-lg mb-3">Posso trazer acompanhante?</h3>
              <p className="text-muted-foreground">
                Claro! Nossa recepção é ampla e confortável. Seus acompanhantes são sempre bem-vindos.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-nude">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl font-semibold mb-6">
            Pronta para Começar?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Entre em contato agora e dê o primeiro passo para conquistar a pele dos seus sonhos
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="luxury" size="lg">
              Agendar Consulta Gratuita
            </Button>
            <Button variant="elegant" size="lg">
              <a href="/jornada">Iniciar Jornada Online</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contato;