import { Link, Route, Routes } from "react-router-dom";
import PedidoListar from "./pages/pedido/listar";
import PedidoCadastrar from "./pages/pedido/cadastrar";
import PedidoAlterar from "./pages/pedido/alterar";
import PedidoEntregue from "./pages/pedido/entregues";
import PedidoNaoEntregue from "./pages/pedido/naoentregues";

function App(){
  return(
    <div>
      <nav style={{ display: "flex", gap: "16px" }}>
        <Link to="/pages/pedido/listar">Listar</Link>
        <Link to="/pages/pedido/cadastrar">Cadastrar</Link>
        <Link to="/pages/pedido/alterar">Alterar</Link>
        <Link to="/pages/pedido/entregues">Listar Entregues</Link>
        <Link to="/pages/pedido/naoentregues">Listar Não Entregues</Link>
      </nav>
      <Routes>
         <Route path="/" element={<PedidoListar />} />
          <Route path="/pages/pedido/listar" element={<PedidoListar />} />
          <Route path="/pages/pedido/cadastrar" element={<PedidoCadastrar />} />
          <Route path="/pages/pedido/alterar" element={<PedidoAlterar />} />
          <Route path="/pages/pedido/entregues" element={<PedidoEntregue />} />
          <Route path="/pages/pedido/naoentregues" element={<PedidoNaoEntregue />} />
      </Routes>

    </div>
  );
}

export default App;