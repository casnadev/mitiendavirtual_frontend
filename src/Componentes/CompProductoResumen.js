import React, { Component } from 'react';

class CompProductoResumen extends Component {

  render(){
    const producto = this.props.pDatosDelProducto;
    const urlImagen = producto.imagen;
    const urlProducto = "producto/" + producto.idproducto;

    return (
      <div className="col mb-4">
        <div className="card h-100 shadow-sm">

          {/* Imagen */}
          <a href={urlProducto} className="text-center">
            <img
              src={urlImagen}
              alt={producto.nombre}
              className="card-img-top"
              style={{
                height: "180px",
                objectFit: "contain",
                padding: "10px"
              }}
            />
          </a>

          {/* Contenido */}
          <div className="card-body d-flex flex-column">

            <a href={urlProducto} className="text-primary text-decoration-none">
              <h6 className="card-title" style={{ minHeight: "40px" }}>
                {producto.nombre}
              </h6>
            </a>

            <p className="card-text text-muted" style={{ minHeight: "80px", fontSize: "14px" }}>
              {producto.descripcion}
            </p>

            <p className="text-primary fw-bold mb-2">
              S/ {producto.precio}
            </p>

            {/* Empuja el botón abajo */}
            <div className="mt-auto">

              <div className="d-flex align-items-center mb-2">
                <span className="me-2">Cantidad:</span>
                <input
                  type="number"
                  min="1"
                  defaultValue="1"
                  className="form-control form-control-sm"
                  style={{ width: "60px" }}
                />
              </div>

              <button className="btn btn-primary btn-sm w-100">
                Agregar al carrito
              </button>

            </div>

          </div>
        </div>
      </div>
    );
  }
}

export default CompProductoResumen;