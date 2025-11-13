import axios from 'axios'
import React, { useEffect, useState } from 'react'

function Cart() {
    let[cartProducts,setCp]=useState()
    useEffect(()=>{
        let cartdata=async ()=>{
            let res=await axios("https://dummyjson.com/carts/1")
            console.log(res.data)
        setCp(res.data)
        }
        cartdata()
    },[])
  return (
    <div>
        <table className='table'>
            <thead>
                <tr>
                <th>Shopping cart</th>
                <th></th>
                <th>price</th>
            </tr>
            </thead>
            <tbody>
                {
               (cartProducts)&&(
                <div>
                    {
                        cartProducts.products.map((item)=>{
                            return(
                                <tr>
                                    <td><img src={item.thumbnail} style={{"height":"200px"}}/></td>
                                    <td>
                                        <h6>{item.title}</h6>
                                        <button className='btn  btn-outline-warning rounded-pill ps-3'>
                                        <span onClick={()=>{item.quantity--}}>-</span>{item.quantity}<span>+</span></button>
                                    </td>
                                    <td>
                                        {item.price}
                                    </td>
                                </tr>
                            )
                        })
                    }
                </div>
               )
            }
            </tbody>
        </table>
    </div>
  )
}

export default Cart