import { GraficoRosquinha } from './GraficoRosquinha';
import { GraficoBarras } from './GraficoBarras';
import { GraficoLinha } from './GraficoLinha';
import { Transacao } from '@/types/transacao';

interface GraficosFinanceirosProps {
  transacoes: Transacao[];
  totalReceitas: number;
  totalDespesas: number;
}

export function GraficosFinanceiros({ 
  transacoes, 
  totalReceitas, 
  totalDespesas 
}: GraficosFinanceirosProps) {
  return (
    <section className="space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <h2 className="text-2xl font-bold text-foreground">📊 Análise Gráfica</h2>
        <div className="flex-1 h-px bg-gradient-to-r from-primary/50 to-transparent"></div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de Rosquinha */}
        <div className="animate-fade-in">
          <GraficoRosquinha 
            totalReceitas={totalReceitas} 
            totalDespesas={totalDespesas} 
          />
        </div>
        
        {/* Gráfico de Linha - Saldo Acumulado */}
        <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <GraficoLinha transacoes={transacoes} />
        </div>
      </div>
      
      {/* Gráfico de Barras - Evolução Mensal */}
      <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <GraficoBarras transacoes={transacoes} />
      </div>
    </section>
  );
}