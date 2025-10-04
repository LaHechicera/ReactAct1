import React from 'react';
import TarjetaProducto from '../components/TarjetaProducto';

function Resenas(){
    return(
        <div className='container my-2'>
      <h1 className='text-center mb-5 display-4 fw-bold'>Reseñas</h1>
      <div className='row'>

        <TarjetaProducto 
        nombre="Por exito de ventas! Leon-O nuevamente disponible!"
        descripcion="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
        // Aqui agregar el boton
        imagen="https://cdnx.jumpseller.com/avso-toyz-store/image/65550263/resize/900/900?1753152536"
        boton="Ver más"
        />

        <TarjetaProducto 
        nombre="Nueva colección de BANPRESTO"
        descripcion="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
        // Aqui agregar el boton
        imagen="https://p-bandai.com/files/shop/2025/07/WGIfajvvJLprrCc2tzx2.png?w=1008&h=504"
        boton="Ver más"
        />

        <TarjetaProducto 
        nombre="Las figuras más esperadas!"
        descripcion="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
        // Aqui agregar el boton
        imagen="https://cdnx.jumpseller.com/avso-toyz-store/image/65755886/resize/900/900?1753633726"
        boton="Ver más"
        />

        </div>
    </div>
    );
}

export default Resenas;