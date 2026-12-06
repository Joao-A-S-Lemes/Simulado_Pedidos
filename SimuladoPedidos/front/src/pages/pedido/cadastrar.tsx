import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_URL } from "../../api";

function PedidoCadastrar() {

  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");
  const navigate = useNavigate();

  async function cadastrar(e: FormEvent) {
    e.preventDefault();
    await axios.post(`${API_URL}/cadastrar`, { descricao , valor});
    navigate("/pages/pedido/listar");
  }
  return (
    <div>
      <h1>Cadastrar Pedido</h1>
      <form onSubmit={cadastrar}>
        <label>Descrição: </label>
        <input type="text" value={descricao}
               onChange={(e) => setDescricao(e.target.value)} />
        <label> Valor: </label>
        <input type="text" value={valor}
               onChange={(e) => setValor(e.target.value)} />
        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
}
export default PedidoCadastrar;