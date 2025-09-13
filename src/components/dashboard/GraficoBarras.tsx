import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3 } from 'lucide-react';
import { Transacao } from '@/types/transacao';

interface GraficoBarrasProps {
  transacoes: Transacao[];
}

export function GraficoBarras({ transacoes }: GraficoBarrasProps) {
  // Agrupar transações por mês
  const agruparPorMes = () => {
    const grupos: Record<string, { receitas: number; despesas: number; mes: string }> = {};
    
    transacoes.forEach(transacao => {
      const data = new Date(transacao.data);
      const chave = `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, '0')}`;
      const mesNome = data.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' });
      
      if (!grupos[chave]) {
        grupos[chave] = { receitas: 0, despesas: 0, mes: mesNome };
      }
      
      if (transacao.tipo === 'receita') {
        grupos[chave].receitas += transacao.valor;
      } else {
        grupos[chave].despesas += transacao.valor;
      }
    });
    
    return Object.values(grupos)
      .sort((a, b) => a.mes.localeCompare(b.mes))
      .slice(-6); // Últimos 6 meses
  };

  const dadosMensais = agruparPorMes();

  const formatarValor = (valor: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0
    }).format(valor);
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border/50 rounded-lg p-3 shadow-lg">
          <p className="font-medium text-card-foreground mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {formatarValor(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  if (dadosMensais.length === 0) {
    return (
      <Card className="bg-gradient-card shadow-card border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            Evolução Mensal
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-64 text-muted-foreground">
            <div className="text-center">
              <BarChart3 className="h-16 w-16 mx-auto mb-4 opacity-50" />
              <p>Nenhum dado disponível</p>
              <p className="text-sm">Adicione transações para ver a evolução</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-card shadow-card border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-primary" />
          Evolução Mensal (Últimos 6 meses)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dadosMensais} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid 
                strokeDasharray="3 3" 
                stroke="hsl(var(--border))" 
                opacity={0.3}
              />
              <XAxis 
                dataKey="mes" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `R$ ${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar 
                dataKey="receitas" 
                fill="#22c55e"
                name="Receitas"
                radius={[4, 4, 0, 0]}
                animationBegin={0}
                animationDuration={800}
              />
              <Bar 
                dataKey="despesas" 
                fill="#ef4444"
                name="Despesas"
                radius={[4, 4, 0, 0]}
                animationBegin={200}
                animationDuration={800}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}