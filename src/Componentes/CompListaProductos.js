import React, {Component} from 'react';
import CompProductoResumen from './CompProductoResumen';

class CompListaProductos extends Component {

  render(){
    return  <div className="col-9">
        <p className="h5 text-secondary">Ropa</p>
        <div className="row row-cols-1 row-cols-md-3 g-3">
          {this.props.pListaDeProductos
  .filter(lp => lp.destacado === true)
  .map(lp => 
    <CompProductoResumen 
      pDatosDelProducto={lp} 
      key={lp.idproducto}
    />
)}
        </div>
      </div>
  }
}

export default CompListaProductos;