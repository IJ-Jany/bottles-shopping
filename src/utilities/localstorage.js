const getCart =() => {

    const storedCartString = localStorage.getItem('cart')
    if(storedCartString){
        const storedCart = JSON.parse(storedCartString)
        return storedCart;
    }
    return []
}

const saveCart = cart=> {
    const cartString = JSON.stringify(cart)
    localStorage.setItem('cart', cartString)
}

const addcart = id => {
    const cart = getCart()
    const newCart = [...cart,id]
    saveCart(newCart)
}

const removeCart = id => {
    const storedCart = getCart()
    const remainCart = storedCart.filter(storedId => storedId !==id)
    saveCart(remainCart)
}

export {getCart,addcart, removeCart}