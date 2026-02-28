import React from 'react';
import './bottle.css'

const Bottle = ({bottle, handleAddToCart}) => {

    const {name, price, stock, img} = bottle;

    return (
        <div className='bottle-card'>
            <img src={img} alt={name} />
            <h2>{name}</h2>
            <p>Price: ${price}</p>
            <p>Remaining: {stock}</p>
            <button onClick={() => handleAddToCart(bottle)}>Add to Cart</button>
        </div>
    );
};

export default Bottle;