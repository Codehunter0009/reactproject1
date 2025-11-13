import axios from 'axios'
import React, { useEffect } from 'react'

function Location() {
    useEffect(()=>{
            function getLocation1()
            {
                navigator.geolocation.getCurrentPosition(async (res)=>{
                    let la=res.coords.latitude
                    let lo=res.coords.longitude
                    try{
                       let result= await axios(`https://nominatim.openstreetmap.org/reverse`,{
                        params:{
                            format:"jsonv2",
                            lat:la,
                            lon:lo                            
                        }
                       })
                       let info=result.data.address
                       console.log(info)
                       document.getElementById("street").value=info.road
                       document.getElementById("city").value=info.city
                       document.getElementById("pin").value=info.postcode
                       document.getElementById("state").value=info.state
                    }
                    catch{

                    }
                })
            }
            getLocation1()
    },[])
  return (
    <div className='pt-5 m-5 border'>
        <button className='btn btn-primary'>Get current location</button>
        <form className='form-control col-6'>
            <input type="text" id="street" placeholder='enter street'/><br/>
            <input type="text" id="city" placeholder='Enter city'/><br/>
            <input type="text" id="pin" placeholder='enter pincode'/><br/>
            <input type="text" id="state" placeholder='enter state'/><br/>
            <button>Add address</button>
        </form>
    </div>
  )
}

export default Location