import { useState } from "react";

function Cart(){
    const cartlist =[
        {
            'id':'1',
            'productname':"samsung",
            'price':'30000',
            'image':'https://cdn.gadgetbytenepal.com/wp-content/uploads/2025/01/Samsung-Gslaxy-S25-.jpg'
        },
        {
            'id':'2',
            'productname':"Nokia",
            'price':'12000',
            'image':'https://i01.appmifile.com/webfile/globalimg/products/m/redmi-note-9/s1phoneend.png'
        },
        {
            'id':'3',
            'productname':"Redmi",
            'price':'18000',
            'image':'https://exstatic-in.vivo.com/Yg9VjLb5Z7ptsvQD/1674638135033/724f119743d21047a82d79554730bfe8.png'
        },
    ]

    const [checkedValues,setCheckedValue] = useState([])

     // Handle checkbox change
  const handleCheckboxChange = (e, index) => {
    const newCheckedValues = [...checkedValues];
    newCheckedValues[index] = e.target.checked;
    alert(newCheckedValues)
    setCheckedValue(newCheckedValues);
    
    // Optional: Log or alert the current checked values
    console.log(newCheckedValues);
  };

  const checkedAll = (e)=>{
  setCheckedValue(e);
  }
    
    return(
        <>
         <div>
            <div className="text-start bg-amber-200 p-3">
                <label htmlFor="chk" className="mr-5">Select All</label>
                <input type="checkbox" id="chk"
                onChange={(e)=>checkedAll(e.target.checked)}
                 className="px-2"/>
            </div>
            <div className="w-[60%]">
             <div className="">
                {
                    cartlist.map((cart,index)=>(
                  <div className="h-25 border-b-1 border-white p-3 bg-white shadow-2xl rounded-sm pb-1 flex">
                    <div className="text-start w-[30px]">
                        <input type="checkbox"
                        checked={checkedValues[index] || false}
                        onChange={(e)=> handleCheckboxChange (e,index)}
                        />
                    </div>
                    <div className="flex">
                    <img src={cart.image} width='50' className="h-20"/>
                    <div>
                        <p className="text-start">{cart.productname}</p>
                    <p className="text-start">{cart.price}</p>
                     </div>
                  </div>
                  </div>
                ))
                }
             </div>
            </div>
            <div className="w-[40%]">

            </div>
         </div>
        </>
    )
}

export default Cart;