const Index = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-6 max-w-md mx-auto p-8">
        <h1 className="text-4xl font-bold text-foreground">
          Bem-vindo ao seu projeto!
        </h1>
        <p className="text-xl text-muted-foreground">
          Seu projeto está funcionando perfeitamente. Agora você pode começar a construir sua aplicação incrível!
        </p>
        <div className="flex flex-col gap-4">
          <div className="p-4 bg-card border rounded-lg">
            <h2 className="text-lg font-semibold text-card-foreground mb-2">
              🚀 Status do Projeto
            </h2>
            <p className="text-muted-foreground">
              React + TypeScript + Tailwind CSS configurados e funcionando
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
