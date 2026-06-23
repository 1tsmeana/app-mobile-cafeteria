import { HashRouter, Routes, Route } from 'react-router-dom';
import TelaPrincipal from './components/TelaPrincipal';
import TelaPerfil from './components/TelaPerfil';
import MeusPedidos from './components/MeusPedidos';
import ReservaMesa from './components/ReservaMesa';
import MinhasReservas from './components/MinhasReservas';
import Autenticacao from './components/Autenticacao';
import FaleConosco from './components/FaleConosco';
import Historia from './components/Historia';
import CentralAjuda from './components/CentralAjuda';
import LimparDados from './components/LimparDados';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Autenticacao />} />
        <Route path="/cardapio" element={<TelaPrincipal />} />
        <Route path="/perfil" element={<TelaPerfil />} />
        <Route path="/pedidos" element={<MeusPedidos />} />
        <Route path="/reserva" element={<ReservaMesa />} />
        <Route path="/reserva/:id" element={<ReservaMesa />} />
        <Route path="/reservas" element={<MinhasReservas />} />
        <Route path="/autenticacao" element={<Autenticacao />} />
        <Route path="/contato" element={<FaleConosco />} />
        <Route path="/historia" element={<Historia />} />
        <Route path="/ajuda" element={<CentralAjuda />} />
        <Route path="/limpar-dados" element={<LimparDados />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
