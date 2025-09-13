import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp } from 'lucide-react';
import { Transacao } from '@/types/transacao';

interface GraficoLinhaProps {
  transacoes: Transacao[];
}

export function GraficoLinha({ transacoes }: GraficoLinhaProps) {
  // Calcular saldo acumulado por mês
  const calcularSaldoAcumulado = () => {
    const grupos: Record<string, { saldo: number; mes: string; receitas: number; despesas: number }> = {};
    
    // Primeiro, agrupar por mês
    transacoes.forEach(transacao => {
      const data = new Date(transacao.data);
      const chave = `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, '0')}`;
      const mesNome = data.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' });
      
      if (!grupos[chave]) {
        grupos[chave] = { saldo: 0, mes: mesNome, receitas: 0, despesas: 0 };
      }
      
      if (transacao.tipo === 'receita') {
        grupos[chave].receitas += transacao.valor;
        grupos[chave].saldo += transacao.valor;
      } else {
        grupos[chave].despesas += transacao.valor;
        grupos[chave].saldo -= transacao.valor;
      }
    });
    
    // Ordenar por data e calcular saldo acumulado
    const dadosOrdenados = Object.values(grupos)
      .sort((a, b) => a.mes.localeCompare(b.mes));
    
    let saldoAcumulado = 0;
    return dadosOrdenados.map(item => {
      saldoAcumulado += item.saldo;
      return {
        ...item,
        saldoAcumulado,
        balance: item.receitas - item.despesas
      };
    }).slice(-12); // Últimos 12 meses
  };

  const dadosSaldo = calcularSaldoAcumulado();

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

  if (dadosSaldo.length === 0) {
    return (
      <Card className="bg-gradient-card shadow-card border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Saldo Acumulado
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-64 text-muted-foreground">
            <div className="text-center">
              <TrendingUp className="h-16 w-16 mx-auto mb-4 opacity-50" />
              <p>Nenhum dado disponível</p>
              <p className="text-sm">Adicione transações para ver o saldo</p>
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
          <TrendingUp className="h-5 w-5 text-primary" />
          Evolução do Saldo (Últimos 12 meses)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dadosSaldo} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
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
              <Line 
                type="monotone" 
                dataKey="saldoAcumulado" 
                stroke="#3b82f6"
                strokeWidth={3}
                name="Saldo Acumulado"
                dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2 }}
                animationBegin={0}
                animationDuration={1000}
              />
              <Line 
                type="monotone" 
                dataKey="balance" 
                stroke="#22c55e"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Saldo Mensal"
                dot={{ fill: '#22c55e', strokeWidth: 2, r: 3 }}
                animationBegin={300}
                animationDuration={1000}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}