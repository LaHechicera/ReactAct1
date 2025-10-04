import React from 'react';

function Boton(props){
    const classes = `${props.color} py-2 px-4 text-white font-semibold rounded-lg transition-all`;
    
    if(props.link){
        return <a href={props.link} className={classes}>{props.text}</a>;
    }
    
    return <button onClick={props.onClick} className={classes}>{props.text}</button>;
}

export default Boton;