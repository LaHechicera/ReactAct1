import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home(){

    const navigate = useNavigate();

    return(

        <div style={{paddingTop: '70px', minHeight: '80vh'}}>

            <section className='text-black py-5'>
                <div className='container text-center'>
                    <h1 className='display-4 fw-bold'>Bienvenido a Owl Collectible Figures</h1>
                    <p className='lead'>Encontraras gran variedad de figuras de colección</p>
                    {/*aqui antes habia un boton*/}

                </div>
            </section>

            <section className='py-5'>
                <div className='container'>
                    <div className='row'>

                        {/*Tarjetas*/}
                        <div className='col-md-4 mb-4'>
                            <div className='card h-100'>
                                <div className='card-body text-center'>
                                    <img 
                                    src='https://assets.jumpseller.com/store/avso-toyz-store/themes/615032/options/117804142/Nuevosarribos.png?1692259342'
                                    className='img-fluid' 
                                    alt='Colección'
                                    onClick={() => navigate('/Productos')}>
                                    </img>
                                    <h5 className='fw-bold'>Productos</h5>
                                    <p>Variedad de figuras</p>
                                </div>
                            </div>
                        </div>

                        <div className='col-md-4 mb-4'>
                            <div className='card h-100'>
                                <div className='card-body text-center'>
                                    <img 
                                    src='https://assets.jumpseller.com/store/avso-toyz-store/themes/615032/settings/996e966da09529923d08/BANNERS%20LINEAS-04.jpg?1736212543'
                                    className='img-fluid' 
                                    alt='Reseñas'
                                    onClick={() => navigate('/Resenas')}>
                                    </img>
                                    <h5 className='fw-bold'>Reseñas</h5>
                                    <p>Reseñas sobre tus figuras favoritas</p>
                                </div>
                            </div>
                        </div>
                        <div className='col-md-4 mb-4'>
                            <div className='card h-100'>
                                <div className='card-body text-center'>
                                    <img 
                                    src='https://cdnx.jumpseller.com/avso-toyz-store/image/66282834/resize/900/900?1754618336'
                                    className='img-fluid' 
                                    alt='Reseñas'
                                    >
                                    </img>
                                    <h5 className='fw-bold'>New Arrival</h5>
                                    <p>Nuevos productos mensualmente</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
        </div>
    );
}

export default Home;