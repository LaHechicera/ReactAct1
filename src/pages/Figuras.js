import React from 'react';
import TarjetaProducto from '../components/TarjetaProducto';

function StarWars() {
  return (
    <div className='container my-2'>
      <h1 className='text-center mb-5 display-4 fw-bold'>Todos nuestros productos</h1>
      <div className='row'>

        <TarjetaProducto 
        nombre="Anakin Skywalker"
        descripcion="STAR WARS The Black Series"
        precio="39.990"
        imagen="https://cdnx.jumpseller.com/avso-toyz-store/image/67097065/resize/900/900?1756571296"
        boton="Comprar"
        />

        <TarjetaProducto 
        nombre="Ahsoka Tano (Padawan)"
        descripcion="STAR WARS The Black Series"
        precio="34.990"
        imagen="https://cdnx.jumpseller.com/avso-toyz-store/image/66500783/resize/900/900?1755194859"
        boton="Comprar"
        />

        <TarjetaProducto 
        nombre="Obi-Wan Kenobi"
        descripcion="STAR WARS The Black Series"
        precio="39.990"
        imagen="https://cdnx.jumpseller.com/avso-toyz-store/image/66886684/resize/900/900?1756097236"
        boton="Comprar"
        />

        <TarjetaProducto 
        nombre="Batgirl"
        descripcion="DC Multiverse Batgirl (DC Classic) 7-Inch Scale Action Figure"
        precio="36.990"
        imagen="https://cdnx.jumpseller.com/avso-toyz-store/image/67613014/resize/900/900?1757990919"
        boton="Comprar"
        />

        <TarjetaProducto 
        nombre="The Penguin"
        descripcion="DC Multiverse Theatrical Deluxe Batman Returns Movie The Penguin 7-Inch Scale Action Figure"
        precio="52.990"
        imagen="https://cdnx.jumpseller.com/avso-toyz-store/image/67589924/resize/900/900?1757901712"
        boton="Comprar"
        />

        <TarjetaProducto 
        nombre="The Scarecrow"
        descripcion="DC Multiverse Scarecrow (DC Classic) 7-Inch Scale Action Figure"
        precio="36.990"
        imagen="https://cdnx.jumpseller.com/avso-toyz-store/image/67613069/resize/900/900?1757991130"
        boton="Comprar"
        />

      </div>
    </div>
  );
}

export default StarWars;