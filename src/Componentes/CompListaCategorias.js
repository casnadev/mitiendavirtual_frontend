import React, { Component } from 'react';
import dataJsonListaCategorias from '../DataJson/dataJsonListaCategorias.json';

class CompListaCategorias extends Component {

  render(){
    return (
      <div className="col-3">
        
        <p className="h5 text-secondary">
          Categorías ({dataJsonListaCategorias.length})
        </p>

        <div className="card">
          <ul className="list-group list-group-flush">

            {
              dataJsonListaCategorias.map((categoria) => {

                let url = categoria.nombre === "DESTACADOS"
                  ? "productos/destacados"
                  : "productos/porcategoria/" + categoria.id;

                return (
                  <li className="list-group-item" key={categoria.id}>
                    <a href={url} className="text-secondary">
                      {categoria.nombre}
                    </a>
                  </li>
                )
              })
            }

          </ul>
        </div>

      </div>
    )
  }
}

export default CompListaCategorias;