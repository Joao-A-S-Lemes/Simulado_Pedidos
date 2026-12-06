export interface Pedido {
  id: number;
  descricao?: string;
  valor: number;
  status: string;
  criadoEm: string;
}