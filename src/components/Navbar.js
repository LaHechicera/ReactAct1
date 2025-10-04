import React from 'react';
import { Link } from 'react-router-dom';

function Navbar (){
    return(

        <nav className='navbar navbar-expand-lg navbar-dark bg-dark'>
            <div className='container'>

                <Link className='navbar-brand' to='/'>
                <img src="/logo.jpg" alt="CollectionFig" height="40" /></Link>

                <div className='navbar-nav d-flex flex-row gap-3'>
                    <Link className='nav-link' to='/'>Inicio</Link>
                    <Link className='nav-link' to='/productos'>Productos</Link>
                    <Link className='nav-link' to='/resenas'>Reseñas</Link>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;