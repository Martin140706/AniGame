import CustomHeader from './components/CustomHeader'
import CardGrid from './components/CardGrid'
import {catalogo} from './data'
import { useState } from 'react'

function App(){
  const[busqueda, setBusqueda]= useState('')
  const catalogoFiltrado = catalogo.filter((item)=> item.titulo.toLowerCase().includes(busqueda.toLowerCase()))
  function handleCambioBusqueda(e){
    setBusqueda(e.target.value)
  }
  
  const[favoritos, setFavoritos] = useState([])
  function handleFavorito(id){
    if(favoritos.includes(id)){
      setFavoritos(favoritos.filter((fav) => fav !== id))
    }else{
      setFavoritos([...favoritos, id])
    }
  }
  return(
    <div>
      <header>
        <CustomHeader />
      </header>
      <main>
        <div className='buscadorDiv'>
          <span className="material-symbols-outlined">search</span>
          <input type="text" className='buscador' placeholder='Busca tu anime / juego ...' value={busqueda} onChange={handleCambioBusqueda} />
        </div>
        <CardGrid catalogo={catalogoFiltrado} favoritos={favoritos} handleFavorito={handleFavorito} />
      </main>
      <footer>
        <p>Martín Tolosa - {new Date().getFullYear()}</p>
      </footer>
    </div>
  )
}

export default App