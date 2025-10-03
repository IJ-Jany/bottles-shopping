import React from 'react';

const Cart = ({cart, removeCart}) => {
    return (
        <div>
           {
            cart.map(bottle => <div key={bottle.id}>
                <img src={bottle.image} alt="" />
                <button onClick={() => removeCart(bottle.id)}>x</button>
            </div>)
           } 
        </div>
    );
};

export default Cart;