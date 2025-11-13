import React, { useEffect, useState } from 'react'
import axios from 'axios';
import './Signup.css'
function Search() {
    let[products,setP]=useState()
    let[arr,setA]=useState()
    useEffect(()=>{
       async function  featchData()
        {
            let res=await axios("https://dummyjson.com/products")        
            console.log(res.data.products)
            setP(res.data.products)
        }
        featchData()
    },[])
    function add(e)
    {
        let searchkeyword=e.target.value
        let res=products.filter((item)=>{
                return item.title.toLowerCase().includes(searchkeyword.toLowerCase())
        })
        setA(res)
    }
    function searchItem(title)
    {
        window.location.href=`/search?k=${title}`
    }
  return (
    <div className='search'>
        <input type="text" className='form-control-lg' onChange={add}/>
        <ul className='searchitems'>
            {
                (arr)&&(arr.map((item)=>{
                    return(
                        <li onClick={()=>{searchItem(item.title)}}><img src={item.thumbnail} style={{"height":"50px","width":"50px"}}/>{item.title}</li>
                    )
                }))
            }
        </ul>
    </div>
  )
}

export default Search