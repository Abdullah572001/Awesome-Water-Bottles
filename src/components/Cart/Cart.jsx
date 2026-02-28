import React from 'react';
import './Cart.css';

const Cart = ({cart, handleRemoveFromCart}) => {
    

    return (
        <div className='cart'>
            {
                cart.map(bottle => <div key={bottle.id}>
                    <img  src={bottle.img} alt="Cart Item" />
                    <button onClick={()=> handleRemoveFromCart(bottle.id)}>x</button>
                </div>)
            }
        </div>
    );
};

export default Cart;