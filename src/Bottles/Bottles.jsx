import React, {use, useEffect, useState} from 'react';
import Bottle from '../Bottle/Bottle';
import './bottles.css'
import { addcart, getCart } from '../utilities/localstorage';
import Cart from '../cart/Cart';

const Bottles = ({bottlesPromise}) => {
    const [cart,setCart] = useState([])

    const bottles = use(bottlesPromise)
   
    useEffect(()=>{
const cartIds = getCart()

const storeCart = []
for(const id of cartIds){
    console.log(id)
    const cartBottle = bottles.find(bottle => bottle.id === id)
    if(cartBottle){
        storeCart.push(cartBottle)
    }
}
setCart(storeCart)
    },[bottles])


    const handleCart =(bottle) => {

        const newCart = [...cart, bottle]
        setCart(newCart)

        //save bottle id in localstorage
        addcart(bottle.id)
    }
    console.log(bottles)


    const removeCart = id => {
  const remainingcart = cart.filter(bottle => bottle.id !== id)
  setCart(remainingcart)
  removeCart(id)
    }
    return (
        <div>
            <h3>Total Bottles: {bottles.length}</h3>
            <p>Added to cart: {cart.length}</p>
            <Cart cart={cart} removeCart={removeCart}></Cart>
           <div className='bottle-container'>
             {
                bottles.map(bottle => <Bottle
                     bottle={bottle}
                     key={bottle.id}
                     
                      handleCart={handleCart}>
                    
                     </Bottle>)
            }
           </div>
        </div>
    );
};

export default Bottles;