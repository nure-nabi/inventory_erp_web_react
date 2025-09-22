import { useState } from "react"
import { CiMicrophoneOn, CiSearch, CiSettings } from "react-icons/ci"
import Cart from "./Cart"


function ProductList(){
    const products=[
        {
            'id':'1',
            'name':"Samsung",
            'company':"Samsung",
            'model':"1230",
            'image':'https://cdn.gadgetbytenepal.com/wp-content/uploads/2025/01/Samsung-Gslaxy-S25-.jpg'
        },
        {
            'id':'2',
            'name':"Redmi note 9 pro",
            'company':"Redmi",
            'model':"1230",
            'image':'https://i01.appmifile.com/webfile/globalimg/products/m/redmi-note-9/s1phoneend.png'
        },
         {
            'id':'2',
            'name':"Vivo nine",
            'company':"Vivo",
            'model':"1230",
            'image':'https://exstatic-in.vivo.com/Yg9VjLb5Z7ptsvQD/1674638135033/724f119743d21047a82d79554730bfe8.png'
        },
        {
            'id':'2',
            'name':"Vivo nine",
            'company':"Vivo",
            'model':"1230",
            'image':'https://exstatic-in.vivo.com/Yg9VjLb5Z7ptsvQD/1674638135033/724f119743d21047a82d79554730bfe8.png'
        },
        {
            'id':'2',
            'name':"Vivo nine",
            'company':"Vivo",
            'model':"1230",
            'image':'https://exstatic-in.vivo.com/Yg9VjLb5Z7ptsvQD/1674638135033/724f119743d21047a82d79554730bfe8.png'
        },
        {
            'id':'2',
            'name':"Vivo nine",
            'company':"Vivo",
            'model':"1230",
            'image':'https://exstatic-in.vivo.com/Yg9VjLb5Z7ptsvQD/1674638135033/724f119743d21047a82d79554730bfe8.png'
        },
        {
            'id':'2',
            'name':"Vivo nine",
            'company':"Vivo",
            'model':"1230",
            'image':'https://exstatic-in.vivo.com/Yg9VjLb5Z7ptsvQD/1674638135033/724f119743d21047a82d79554730bfe8.png'
        },
        {
            'id':'2',
            'name':"Vivo nine",
            'company':"Vivo",
            'model':"1230",
            'image':'https://exstatic-in.vivo.com/Yg9VjLb5Z7ptsvQD/1674638135033/724f119743d21047a82d79554730bfe8.png'
        },
        {
            'id':'2',
            'name':"Vivo nine",
            'company':"Vivo",
            'model':"1230",
            'image':'https://exstatic-in.vivo.com/Yg9VjLb5Z7ptsvQD/1674638135033/724f119743d21047a82d79554730bfe8.png'
        },   
    ]

    const [activeTab, setActiveTab] = useState(0)
    const [check,setChecked] = useState(false)
    const [selectValue,setSelectValue] = useState('')

   
    return(
        <>
       <div className="flex flex-row"> 
        <div className="flex flex-col w-[20%]  mt-10">
          <div className="px-5 pb-2 w-full">
          <input type="button" value='Category'
          onClick={() => setActiveTab(1)}
            className={`cursor-pointer border border-slate-200 p-2 rounded-sm w-full ${
                activeTab ===1
                ? "bg-blue-400 text-white border hover:bg-blue-600"
                :"bg-slate-100 text-black border"
            } `}/>
         </div>
         <div className="px-5 pb-2 w-full">
            <input type="button" value='Product'
            onClick={() => setActiveTab(2)}
            className={`cursor-pointer border border-slate-200 p-2 rounded-sm w-full ${
                activeTab ===2
                ? "bg-blue-400 text-white border hover:bg-blue-600"
                :"bg-slate-100 text-black border"
            }`}/>
         </div>
         <div>
            <input type="checkbox" id='chkid' checked={check}
            onChange={(e) => setChecked(!check)}/>
         </div>
         <div className="flex items-center">
            <lable htmlFor='sort'>Category</lable>
            <select
            id ="sort"
            value={selectValue}
            className="border border-gray-300 rounded-sm px-3 py-1 focus:ring-1 focus:ring-blue-500"
            onChange={(e)=> setSelectValue(e.target.value)}
            >
                <option>---Category---</option>
                 <option value='Category1'>Category1</option>
                 <option value='Category2'>Category2</option>
                  <option value='Category3'>Category3</option>
            </select>
        </div>
        </div>
         
         
         <div className="w-[80%]">
            <div className="relative w-1/2">
                <input type="text" placeholder="search product"
                className="border-slate-100 w-full
                px-10 py-2 rounded-full  border-1 "/>
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <CiSearch className="text-gray-400" />
                </div>

                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <CiMicrophoneOn className="text-gray-400"/>
                </div>

            </div>
             <div className="flex flex-row  text-1xl">
        Product Name
        </div>
         <div className="grid grid-cols-4 gap-x-2  ">
       {products.map((product)=>(
           <div key={product.id} className="">
                    <div className="mt-5 bg-slate-100 text-center items-center justify-center p-1 border rounded-sm
                   border-white hover:border-blue-200  hover:scale-105 transition duration-150 cursor-pointer">
                    <img src={product.image} alt={product.name} width="100" className="w-full h-48 object-contain mb- "/>
                    <p className="font-bold text-lg">{product.name}</p>
                    <p>{product.company}</p>
                    <p className="">{product.model}</p>

                    <div className="w-full mt-5">
                        <input type="button" value='Add to cart'
                        className="w-full p-2 border border-white bg-slate-500 rounded-sm hover:bg-slate-600 text-white"/>
                    </div>
                    <div className="w-full mt-2">
                        <input type="button" value='Buy now'
                        className="w-full p-2 border border-slate-400  rounded-sm hover:bg-green-600 hover:text-white text-black"/>
                    </div>
                    </div>
                    
                </div>
      
         )) }
        </div>
         </div>
       </div>
       
        <Cart/>

        </>
    )
}

export default ProductList