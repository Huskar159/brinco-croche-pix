import { AppHeader } from "@/components/layout/AppHeader";
import { BottomNav } from "@/components/layout/BottomNav";
import { ChevronLeft, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Fornecedores = () => {
  // Mantém apenas os três links fornecidos pelo usuário
  const suppliers = [
    {
      name: "Kit Crochê Completo - 53 Peças",
      category: "Kit Completo",
      link: "https://shopee.com.br/Kit-Croch%C3%AA-Completo-53-Pe%C3%A7as-Para-Fazer-Amigurumi-Agulhas-Cabo-Soft-Tesoura-Acess%C3%B3rios-Lar-das-Fitas-i.303439511.22312886165?extraParams=%7B%22display_model_id%22%3A219608121636%2C%22model_selection_logic%22%3A3%7D&sp_atk=2ca04bf9-8311-4314-ad4a-82974edb10d2&xptdk=2ca04bf9-8311-4314-ad4a-82974edb10d2",
      description: "Kit completo com agulhas, tesoura e acessórios para crochê"
    },
    {
      name: "Kit com 12 Linhas de Crochê - Cores Variadas",
      category: "Linhas",
      link: "https://shopee.com.br/Kit-Com-12-Linhas-De-Croche-Cores-Variados-i.1573145228.23098860644?extraParams=%7B%22display_model_id%22%3A209178909789%2C%22model_selection_logic%22%3A3%7D&sp_atk=0ca85142-aeb6-4d2c-bf99-418371146b00&xptdk=0ca85142-aeb6-4d2c-bf99-418371146b00",
      description: "Pacote com 12 cores variadas de linha para crochê"
    },
    {
      name: "59Pcs Wool Crochet Hooks - Acessórios",
      category: "Acessórios",
      link: "https://shopee.com.br/59Pcs-Wool-Crochet-Hooks-Artesanato-DIY-Artesanal-Fios-de-L%C3%A3-Acess%C3%B3rios-de-Costura-i.1006215031.29657034442?extraParams=%7B%22display_model_id%22%3A29819170656%2C%22model_selection_logic%22%3A3%7D&sp_atk=033eb27e-eeff-476e-a6a6-d628cbccefc7&xptdk=033eb27e-eeff-476e-a6a6-d628cbccefc7",
      description: "Conjunto com 59 peças entre agulhas e acessórios para crochê"
    }
  ];
  
  return (
    <div className="min-h-screen bg-background pb-20">
      <AppHeader />
      
      <div className="px-4 py-6">
        <Link to="/" className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors mb-4">
          <ChevronLeft className="w-5 h-5" />
          <span className="font-semibold">Voltar</span>
        </Link>
        
        <h1 className="text-3xl font-bold text-foreground mb-2">Fornecedores</h1>
        <p className="text-muted-foreground mb-6">
          Lista de fornecedores recomendados para seus materiais
        </p>
        
        <div className="space-y-4">
          {suppliers.map((supplier, index) => (
            <div 
              key={index}
              className="bg-card p-5 rounded-2xl shadow-md hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex-1">
                  <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full mb-2">
                    {supplier.category}
                  </span>
                  <h3 className="text-lg font-bold text-card-foreground mb-1">
                    {supplier.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {supplier.description}
                  </p>
                </div>
              </div>
              
              <Button 
                className="w-full mt-3 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                onClick={() => window.open(supplier.link, '_blank')}
              >
                Acessar Fornecedor
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </div>
          ))}
        </div>
        {/* Bloco de dúvidas removido conforme solicitado */}
      </div>
      
      <BottomNav />
    </div>
  );
};

export default Fornecedores;
