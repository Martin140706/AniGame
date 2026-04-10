function ItemCard(props){
    const esFavorito = props.favoritos.includes(props.id)
    return(
        <div className={props.destacado ? 'card destacada' : 'card'}>
            <h3 className="titulo">{props.titulo}</h3>
            <p className="categoria">{props.categoria}</p>
            <p className="anio">{props.anio}</p>
            <button className="btnFav" onClick={() => props.handleFavorito(props.id)}>{esFavorito ? '⭐ Favorito':'☆ No favorito'}</button>
        </div>
    )
}

export default ItemCard