import { useEffect, useState } from "react";
import axios from "axios";
import { Pedido } from "../../models/pedido";
import { API_URL } from "../../api";

function PedidoAlterar() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [novos, setNovos] = useState<Record<number, string>>({});


  useEffect(() => {
    carregarPedidos();
  }, []);

async function alterarValor(id: number) {
  const valor = Number((novos[id] ?? "").replace(",", "."));
  await axios.patch(`${API_URL}/alterarvalor/${id}`, { valor });
  setNovos({ ...novos, [id]: "" });
  carregarPedidos();
}

  async function carregarPedidos() {
    try {
      const resposta = await axios.get<Pedido[]>(`${API_URL}/listar`);
      setPedidos(resposta.data);
    } catch (erro) {
      setPedidos([]);
    }
  }

  async function alterar(id: number) {
    await axios.patch(`${API_URL}/alterar/${id}`);
    carregarPedidos();
  }

  function textoBotao(status: string) {
    if (status === "Recebido") return "Em preparo";
    if (status === "Em preparo") return "Entregue";
    return "";
  }

  return (
    <div>
      <h1>Alterar Pedido</h1>
      <table border={1}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Descrição</th>
            <th>Status</th>
            <th>Valor</th>
            <th>Alterar valor</th>
            <th>Alterar Status</th>
          </tr>
        </thead>
        <tbody>
          {pedidos.map((pedido) => (
            <tr key={pedido.id}>
              <td>{pedido.id}</td>
              <td>{pedido.descricao}</td>
              <td>{pedido.status}</td>
              <td>{pedido.valor}</td>
              <td>
                <input type="text" value={novos[pedido.id] ?? ""}
                onChange={(e) => setNovos({ ...novos, [pedido.id]: e.target.value })} />
                <button onClick={() => alterarValor(pedido.id)}>Salvar</button>
              </td>
              <td>
                {pedido.status !== "Entregue" && (
                  <button onClick={() => alterar(pedido.id)}>
                    {textoBotao(pedido.status)}
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PedidoAlterar;