import { Trash2, TrendingUp, TrendingDown, Calendar, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Transacao } from '@/types/transacao';

interface HistoricoTransacoesProps {
  transacoes: Transacao[];
  onExcluirTransacao: (id: string) => void;
}

export function HistoricoTransacoes({ transacoes, onExcluirTransacao }: HistoricoTransacoesProps) {
  const formatarValor = (valor: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(valor);
  };

  const formatarData = (data: string) => {
    return new Date(data).toLocaleDateString('pt-BR');
  };

  const transacoesOrdenadas = [...transacoes].sort((a, b) => 
    new Date(b.data).getTime() - new Date(a.data).getTime()
  );

  if (transacoes.length === 0) {
    return (
      <Card className="bg-gradient-card shadow-card border-border/50">
        <CardContent className="p-8 text-center">
          <DollarSign className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <p className="text-lg font-medium text-muted-foreground mb-2">
            Nenhuma transação encontrada
          </p>
          <p className="text-sm text-muted-foreground">
            Adicione sua primeira transação usando o formulário acima.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-card shadow-card border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          Histórico de Transações ({transacoes.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {transacoesOrdenadas.map((transacao) => (
            <div
              key={transacao.id}
              className={`
                flex items-center justify-between p-4 rounded-lg border transition-all duration-200
                ${transacao.tipo === 'receita' 
                  ? 'bg-success/5 border-success/20 hover:bg-success/10' 
                  : 'bg-destructive/5 border-destructive/20 hover:bg-destructive/10'
                }
                hover:scale-[1.02] hover:-translate-y-0.5
              `}
            >
              <div className="flex items-center gap-4 flex-1">
                <div className={`
                  p-2 rounded-full
                  ${transacao.tipo === 'receita' 
                    ? 'bg-success/20 text-success' 
                    : 'bg-destructive/20 text-destructive'
                  }
                `}>
                  {transacao.tipo === 'receita' ? (
                    <TrendingUp className="h-4 w-4" />
                  ) : (
                    <TrendingDown className="h-4 w-4" />
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium text-foreground">
                      {transacao.descricao}
                    </p>
                    <span className={`
                      font-bold text-lg
                      ${transacao.tipo === 'receita' ? 'text-success' : 'text-destructive'}
                    `}>
                      {transacao.tipo === 'receita' ? '+' : '-'}{formatarValor(Math.abs(transacao.valor))}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {formatarData(transacao.data)}
                    </span>
                    <span className={`
                      text-xs px-2 py-1 rounded-full font-medium
                      ${transacao.tipo === 'receita' 
                        ? 'bg-success/20 text-success' 
                        : 'bg-destructive/20 text-destructive'
                      }
                    `}>
                      {transacao.tipo === 'receita' ? 'Receita' : 'Despesa'}
                    </span>
                  </div>
                </div>
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => onExcluirTransacao(transacao.id)}
                className="ml-4 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}