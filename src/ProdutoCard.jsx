function ProdutoCard(props) {
    return (
        <div className="produto-card">
            <span className="badge-categoria">{props.categoria}</span>
            <h3>{props.nome}</h3>
            <p className="produto-marca">Marca: <strong>{props.marca}</strong></p>
            <p className="produto-preco">R$ {props.preco}</p>
            <div className="produto-detalhes">
                <span>Estoque: <strong>{props.quantidade} un.</strong></span>
                <span>Garantia: <strong>{props.garantiaMeses} meses</strong></span>
            </div>
        </div>
    );
}

export default ProdutoCard;
