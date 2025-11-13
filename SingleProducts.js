import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ReactImageMagnify from "react-image-magnify";
import { ToastContainer, toast } from 'react-toastify';

function SingleProducts() {
  let { id } = useParams();
  let [images, setI] = useState([]);
  let [main, setM] = useState();
  let [p, setP] = useState();
  let[quantity,setQ]=useState()

  useEffect(() => {
    async function fdata() {
      let res = await axios("https://dummyjson.com/products/" + id);
      let product = res.data;
      console.log(product)
      setP(product);
      setI(product.images);
      setM(product.thumbnail);
    }
    fdata();
  }, [id]);
  async function cart(pid)
  {
    
   if(quantity!=0)
   {
      let res=await axios.post("https://dummyjson.com/carts/add",{
        userId:1,
        products:[
          {
            id:pid,
            quantity:quantity
          }
        ]
      })
      console.log(res)
   }
  
  }
function ab(e)
{
  setQ(e.target.value)
 if(e.target.value>p.stock)
 {
    toast.warning("not avilable!")
 }
 else{
    toast.success("avilable")
 }
}
  return (
    <div className="row p-5">
      <div className="col-2">
        {images &&
          images.map((item, index) => (
            <div key={index}>
              <img
                src={item}
                alt=""
                style={{ height: "100px", cursor: "pointer", marginBottom: "10px" }}
                onMouseOver={() => {
                  setM(item);
                }}
              />
            </div>
          ))}
      </div>

      <div className="col-5">
        {main && (
          <ReactImageMagnify
            {...{
              smallImage: {
                alt: p?.title || "Product",
                isFluidWidth: true,
                src: main,
              },
              largeImage: {
                src: main,
                width: 1200,
                height: 1800,
              },
              enlargedImagePosition: "beside",
              lensStyle: { backgroundColor: "rgba(0,0,0,.2)" },
              enlargedImageContainerDimensions: {
                width: "100%",
                height: "100%",
              },
            }}
          />
        )}
      </div>

      <div className="col-3">
        {p && (
          <div>
            <h5>{p.title}</h5>
            <span className="badge bg-success">{p.rating}</span>
            <p>{p.description}</p>
          </div>
        )}
      </div>
      <div className="col-2 card">
            {p && (
          <div>
            <h4>{p.price}</h4>
            {
                (p.stock==0)?(<p className="text-danger">out of stock</p>):(<p className="text-success">In stock</p>)
            }
            <select className="form-control" onChange={ab}>

                <option value={1}>1</option>
                <option value={2}>2</option>
                <option  value={3}>3</option>
                <option  value={4}>4</option>
                <option  value={100}>5</option>
            </select>
            <button className="btn btn-lg btn-warning mt-2 rounded-pill" onClick={()=>{
              cart(p.id)
            }}>Add to cart</button>
          </div>
        )}
      </div>
      <ToastContainer
      position="top-center"
   
       />
    </div>
  );
}

export default SingleProducts;

