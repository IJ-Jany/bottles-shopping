import React from 'react';
import './bottle.css'

const Bottle = ({bottle, handleCart}) => {
    console.log(bottle)

    const {image, brand, 
price_usd} = bottle;
    return (
        <div className='card bottle'>
            <img src={image} alt="" />
            <h3>{brand}</h3>
            <p>${price_usd}</p>
            <button onClick={handleCart}>Buy Now</button>
        </div>
    );
};

export default Bottle;