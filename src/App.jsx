import Cabecalho from "./Cabecalho";
import ProdutoCard from "./ProdutoCard";
import Rodape from "./Rodape";
import "./App.css";

function App() {
  return (
    <div className="container">
      <Cabecalho />

      <main>
        <div className="secao-titulo">
          <h2>Catálogo de Produtos em Destaque</h2>
          <p>Equipamentos selecionados com garantia e pronta entrega</p>
        </div>

        <div className="produtos">
          <ProdutoCard
            nome="Placa de Vídeo RTX 4060 Dual OC 8GB"
            marca="ASUS"
            categoria="Hardware"
            preco="2.199,90"
            quantidade={8}
            garantiaMeses={36}
          />

          <ProdutoCard
            nome="Mouse Gamer Sem Fio G Pro X Superlight"
            marca="Logitech"
            categoria="Periféricos"
            preco="749,00"
            quantidade={4}
            garantiaMeses={24}
          />

          <ProdutoCard
            nome="SSD NVMe 1TB NV2 M.2 2280"
            marca="Kingston"
            categoria="Armazenamento"
            preco="389,90"
            quantidade={15}
            garantiaMeses={36}
          />

          <ProdutoCard
            nome="Teclado Mecânico Kumara RGB Switch Blue"
            marca="Redragon"
            categoria="Periféricos"
            preco="229,90"
            quantidade={12}
            garantiaMeses={12}
          />

          <ProdutoCard
            nome="Monitor Gamer UltraGear 24'' IPS 144Hz"
            marca="LG"
            categoria="Monitores"
            preco="899,00"
            quantidade={6}
            garantiaMeses={12}
          />

          <ProdutoCard
            nome="Memória RAM Vengeance LPX 16GB DDR4 3200MHz"
            marca="Corsair"
            categoria="Hardware"
            preco="279,90"
            quantidade={20}
            garantiaMeses={60}
          />
        </div>
      </main>

      <Rodape />
    </div>
  );
}

export default App;
