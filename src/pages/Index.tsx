import { useState } from 'react';
import { TrendingUp, TrendingDown, DollarSign, Wallet } from 'lucide-react';
import { CartaoResumo } from '@/components/dashboard/CartaoResumo';
import { FormularioTransacao } from '@/components/dashboard/FormularioTransacao';
import { HistoricoTransacoes } from '@/components/dashboard/HistoricoTransacoes';
import { GraficosFinanceiros } from '@/components/dashboard/GraficosFinanceiros';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { Transacao } from '@/types/transacao';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const [transacoes, setTransacoes] = useLocalStorage<Transacao[]>('transacoes-financas', []);
  const { toast } = useToast();

  const adicionarTransacao = (novaTransacao: Omit<Transacao, 'id'>) => {
    const transacaoComId = {
      ...novaTransacao,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    };
    
    setTransacoes(prev => [...prev, transacaoComId]);
    
    toast({
      title: "Transação adicionada!",
      description: `${novaTransacao.tipo === 'receita' ? 'Receita' : 'Despesa'} de ${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(novaTransacao.valor)} foi adicionada com sucesso.`,
    });
  };

  const excluirTransacao = (id: string) => {
    const transacao = transacoes.find(t => t.id === id);
    setTransacoes(prev => prev.filter(t => t.id !== id));
    
    if (transacao) {
      toast({
        title: "Transação excluída!",
        description: `A transação "${transacao.descricao}" foi removida.`,
        variant: "destructive",
      });
    }
  };

  // Cálculos do resumo financeiro
  const totalReceitas = transacoes
    .filter(t => t.tipo === 'receita')
    .reduce((acc, t) => acc + t.valor, 0);

  const totalDespesas = transacoes
    .filter(t => t.tipo === 'despesa')
    .reduce((acc, t) => acc + t.valor, 0);

  const balanceTotal = totalReceitas - totalDespesas;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-card border-b border-border/50 shadow-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-full bg-gradient-primary shadow-primary">
              <Wallet className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                Dashboard Financeiro
              </h1>
              <p className="text-muted-foreground mt-1">
                Controle suas finanças de forma simples e eficiente
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Cards de Resumo */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <CartaoResumo
            titulo="Total de Receitas"
            valor={totalReceitas}
            icone={TrendingUp}
            tipo="receita"
          />
          <CartaoResumo
            titulo="Total de Despesas"
            valor={totalDespesas}
            icone={TrendingDown}
            tipo="despesa"
          />
          <CartaoResumo
            titulo="Balanço Total"
            valor={balanceTotal}
            icone={DollarSign}
            tipo="balance"
          />
        </section>

        {/* Formulário de Transação */}
        <section>
          <FormularioTransacao onAdicionarTransacao={adicionarTransacao} />
        </section>

        {/* Gráficos Financeiros */}
        <GraficosFinanceiros 
          transacoes={transacoes}
          totalReceitas={totalReceitas}
          totalDespesas={totalDespesas}
        />

        {/* Histórico de Transações */}
        <section>
          <HistoricoTransacoes 
            transacoes={transacoes}
            onExcluirTransacao={excluirTransacao}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-border/50 bg-gradient-card">
        <div className="container mx-auto px-4 py-6 text-center">
          <p className="text-sm text-muted-foreground">
            Dashboard de Finanças Pessoais - Gerencie seu dinheiro com inteligência
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;