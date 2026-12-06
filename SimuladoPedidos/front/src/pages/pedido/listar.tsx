import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../../api";
import { Pedido } from "../../models/pedido";


function PedidoListar() {                       // [2] componente = função que devolve a tela
  const [pedidos, setPedidos] = useState<Pedido[]>([]);   // [3] ESTADO (começa vazio)
  useEffect(() => {                              // [4] roda 1 vez ao abrir a página
    carregarPedidos();
  }, []);
  async function carregarPedidos() {            // [5] busca na API e guarda no estado
    try {
      const resposta = await axios.get<Pedido[]>(`${API_URL}/listar`);
      setPedidos(resposta.data);
    } catch (erro) {
      setPedidos([]);                           // listar devolve 404 se estiver vazio
    }
  }
  return (                                       // [6] JSX: o que aparece na tela
    <div>
      <h1>Listar Pedidos</h1>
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
export default PedidoListar;