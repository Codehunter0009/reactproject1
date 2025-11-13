import axios from 'axios'
import React, { useEffect, useState } from 'react'
function RealtedProducts() {
    let[data,setD]=useState()
    let res=new URLSearchParams(window.location.search)
    let searchKey=res.get("k")
    useEffect(()=>{
        async function featchData()
        {
            let data=await axios("https://dummyjson.com/products/search?q=phone")
            setD(data.data.products)            
        }
        featchData()
    },[])
  return (
    <div>
        {
            (data)&&(<div>

                {
                    data.map((item)=>{
                        return(
                            <div className='row mb-2 '>
                                <div className='col-3'>
                                    <a href={`/s/${item.id}`}><img src={item.thumbnail} style={{"height":"200px"}}/></a>
                                </div>
                                <div className='col-6'>
                                    <h5>{item.title}</h5>
                                </div>
                                <div className='col-3'>
                                    <h5>{item.price}</h5>
                                </div>
                            </div>
                        )
                    })
                }
            </div>)
        }
    </div>
  )
}

export default RealtedProducts