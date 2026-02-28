import React, { use, useEffect, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import './Bottles.css'
import Cart from '../Cart/Cart';
import { addItemToLocalStorageCart, getCartFromLocalStorage, removeItemFromLocalStorageCart } from '../../utilities/localStorage';


const Bottles = ({bottlesPromise}) => {

    const bottles = use(bottlesPromise);

    const [cart, setCart] = useState([]);

    const handleAddToCart = (bottle) => {
        const newCart = [...cart, bottle];
        setCart(newCart);

        addItemToLocalStorageCart(bottle.id);
    }

    const handleRemoveFromCart = (id) => {
        const newCart = cart.filter(bottle => bottle.id !== id);
        setCart(newCart);

        removeItemFromLocalStorageCart(id);
    }

    useEffect(() => {
        const storedCartIds = getCartFromLocalStorage();

        const storedCard = [];

        for (const id of storedCartIds) {
            const bottle = bottles.find(bottle => bottle.id === id);

            if(bottle){
                storedCard.push(bottle);
            }
        }

        setCart(storedCard);
    }, [])

    
    // console.log(bottles)

    return (
        <div>
            <h3>Bottles : {bottles.length}</h3>
            <h4>Cart Items: {cart.length}</h4>
            <Cart handleRemoveFromCart={handleRemoveFromCart} cart={cart}></Cart>
            <div className='bottles-container'>
                {
                    bottles.map(bottle => <Bottle key={bottle.id}
                         bottle={bottle}
                         handleAddToCart={handleAddToCart}></Bottle>)
                }
            </div>
        </div>
    );
};

export default Bottles;