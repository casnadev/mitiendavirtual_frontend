import React, { Component } from 'react';

class CompCabecera extends Component {
  render() {
    return (
      <nav className="navbar navbar-expand-md navbar-dark bg-dark mb-4">
        <div className="container d-flex justify-content-between align-items-center">
          <a className="navbar-brand m-0" href="/">
            <img
              src="/imagenes/logo.png"
              width="250"
              height="35"
              alt="Logo"
              style={{ objectFit: "contain" }}
            />
          </a>

          <div className="d-flex align-items-center">
            <img
              src="/imagenes/carrito.png"
              width="24"
              height="24"
              alt="Carrito"
              style={{ objectFit: "contain" }}
            />
            <a className="text-danger ms-1" href="/carrito" style={{ textDecoration: "none" }}>
              3 producto(s)
            </a>
          </div>
        </div>
      </nav>
    );
  }
}

export default CompCabecera;