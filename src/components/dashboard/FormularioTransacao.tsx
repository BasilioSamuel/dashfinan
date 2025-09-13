import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus } from 'lucide-react';
import { Transacao } from '@/types/transacao';

interface FormularioTransacaoProps {
  onAdicionarTransacao: (transacao: Omit<Transacao, 'id'>) => void;
}

export function FormularioTransacao({ onAdicionarTransacao }: FormularioTransacaoProps) {
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [data, setData] = useState(new Date().toISOString().split('T')[0]);
  const [tipo, setTipo] = useState<'receita' | 'despesa'>('receita');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!descricao.trim() || !valor) {
      return;
    }

    const novaTransacao = {
      descricao: descricao.trim(),
      valor: parseFloat(valor),
      data,
      tipo,
    };

    onAdicionarTransacao(novaTransacao);
    
    // Reset form
    setDescricao('');
    setValor('');
    setData(new Date().toISOString().split('T')[0]);
  };

  return (
    <Card className="bg-gradient-card shadow-card border-border/50 hover:shadow-card/60 transition-all duration-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Plus className="h-5 w-5 text-primary" />
          Adicionar Transação
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="descricao">Descrição</Label>
              <Input
                id="descricao"
                type="text"
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                placeholder="Ex: Salário, Conta de Luz..."
                required
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="valor">Valor (R$)</Label>
              <Input
                id="valor"
                type="number"
                step="0.01"
                min="0"
                value={valor}
                onChange={(e) => setValor(e.target.value)}
                placeholder="0,00"
                required
                className="mt-1"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="data">Data</Label>
              <Input
                id="data"
                type="date"
                value={data}
                onChange={(e) => setData(e.target.value)}
                required
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="tipo">Tipo</Label>
              <Select value={tipo} onValueChange={(value: 'receita' | 'despesa') => setTipo(value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="receita">Receita</SelectItem>
                  <SelectItem value="despesa">Despesa</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <Button 
            type="submit" 
            className="w-full bg-gradient-primary hover:bg-primary/90 shadow-primary hover:shadow-primary/40 transition-all duration-300"
          >
            <Plus className="h-4 w-4 mr-2" />
            Adicionar Transação
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}