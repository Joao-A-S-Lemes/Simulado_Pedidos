import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../../api";
import { Pedido } from "../../models/pedido";


function PedidoNaoEntregue() {                      
  const [pedidos, setPedidos] = useState<Pedido[]>([]); 
  useEffect(() => {                              
    carregarPedidos();
  }, []);

  async function carregarPedidos() {            
    try {
      const resposta = await axios.get<Pedido[]>(`${API_URL}/naoentregues`);
      setPedidos(resposta.data);
    } catch (erro) {
      setPedidos([]);                          
    }
  }
  return (                                       
    <div>
      <h1>Listar Pedidos Não Entregues</h1>
      <table border={1}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Descrição</th>
            <th>Status</th>
            <th>Preço</th>
            <th>Criado em</th></tr>
        </thead>
        <tbody>
          {pedidos.map((pedido) => (
            <tr key={pedido.id}>
              <td>{pedido.id}</td>
              <td>{pedido.descricao}</td>
              <td>{pedido.status}</td>
              <td>{pedido.valor}</td>
              <td>{new Date(pedido.criadoEm).toLocaleString("pt-BR")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default PedidoNaoEntregue;