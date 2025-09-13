import { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface CartaoResumoProps {
  titulo: string;
  valor: number;
  icone: LucideIcon;
  tipo: 'receita' | 'despesa' | 'balance';
}

export function CartaoResumo({ titulo, valor, icone: Icone, tipo }: CartaoResumoProps) {
  const formatarValor = (valor: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(valor);
  };

  const getCardStyles = () => {
    switch (tipo) {
      case 'receita':
        return 'bg-gradient-success shadow-success border-success/20 hover:shadow-success/40';
      case 'despesa':
        return 'bg-gradient-destructive shadow-destructive border-destructive/20 hover:shadow-destructive/40';
      case 'balance':
        return valor >= 0 
          ? 'bg-gradient-success shadow-success border-success/20 hover:shadow-success/40'
          : 'bg-gradient-destructive shadow-destructive border-destructive/20 hover:shadow-destructive/40';
      default:
        return 'bg-gradient-primary shadow-primary border-primary/20 hover:shadow-primary/40';
    }
  };

  const getIconStyles = () => {
    return 'text-white/90 drop-shadow-sm';
  };

  return (
    <Card className={`${getCardStyles()} border transition-all duration-300 hover:scale-105 hover:-translate-y-1`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-white/80 uppercase tracking-wider">
              {titulo}
            </p>
            <p className="text-3xl font-bold text-white mt-2 drop-shadow-sm">
              {formatarValor(valor)}
            </p>
          </div>
          <div className="p-3 rounded-full bg-white/10 backdrop-blur-sm">
            <Icone className={`h-8 w-8 ${getIconStyles()}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}