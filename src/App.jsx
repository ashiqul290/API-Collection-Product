import { useState, useEffect } from "react";
import "./App.css";

function App() {
  let [details, setDetails] = useState([]);
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setDetails(data));
  }, []);

  console.log(details);
  return (<>
  {
    details.map((item)=>(
      <>
    <div className="container">   
        <div className="content">
         <div className="img-box">
           <img src={item.image} alt="" />
         </div>
          <div className="text">
            <h3>{item.title} </h3>
            <p>Price: <span> ${item.price}</span><sub>  {item.rating.rate}%</sub></p>
            <div className="star">
              <i class="fa-regular fa-star"></i><i class="fa-regular fa-star"></i><i class="fa-regular fa-star"></i><i class="fa-regular fa-star"></i><i class="fa-regular fa-star"></i><span> ({item.rating.count})</span>
            </div>
          <div className="addToCard">
            <button className="buy">Buy Now</button>
            <button className="add">Add to Cart</button>
          </div>

          </div>
        </div>
      </div>
  
      </>
    ))
  }
  </>)
}

export default App;
