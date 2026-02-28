// get cart from local storage
const getCartFromLocalStorage = () => {
    const cart = localStorage.getItem('cart');
    if(cart){
        return JSON.parse(cart);
    }
    return[];
}

// set cart to local storage
const setCartToLocalStorage = (cart) => {
    const cartStr = JSON.stringify(cart);
    localStorage.setItem('cart', cartStr);
}

const addItemToLocalStorageCart = id => {
    const cart = getCartFromLocalStorage();
    cart.push(id);

    setCartToLocalStorage(cart);
}

// remove item from local storage cart
const removeItemFromLocalStorageCart = id => {
    const cart = getCartFromLocalStorage();
    const newCart = cart.filter(storedId => storedId !== id);

    setCartToLocalStorage(newCart);
}

export {addItemToLocalStorageCart,
     getCartFromLocalStorage,
    removeItemFromLocalStorageCart};