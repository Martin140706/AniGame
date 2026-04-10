import ItemCard from './ItemCard'

function CardGrid(props){
    return(
        <div className='contenedorTarjetas'>
            {
                props.catalogo.map((item) =>{
                    return <ItemCard key={item.id} id={item.id} titulo={item.titulo} categoria={item.categoria} anio={item.anio} destacado={item.destacado} favoritos={props.favoritos} handleFavorito={props.handleFavorito}/>

                })
            }
        </div>
    )
}

export default CardGrid