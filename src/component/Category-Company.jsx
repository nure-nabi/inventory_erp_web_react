import { useState } from "react"

function CategoryCompany(){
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
    ]
     const [Categories,setCategories] = useState(true) 
      const [Companies,setCompanies] = useState(false) 

      const _category = (()=>{
        setCompanies(false)
        setCategories(true)
      })

      const _company = (()=>{
        setCompanies(true)
        setCategories(false)
      })

      
    return(
        <>
        <div className="flex flex-row bg-gray-100 shadow gap-5">
           <h3 onClick={()=>_category()} className={`border-b-2 ${
            Categories ? " border-blue-900  pb-2 text-blue-500"
            : " border-slate-500  pb-2 text-slate-500"
           
          } border-blue-900  pb-2 text-blue-500 font-semibold cursor-pointer`}>
            Categories
          </h3>
         
           <h3 onClick={()=>_company()} className={`border-b-2 ${
            Companies ? " border-blue-900  pb-2 text-blue-500"
            : " border-slate-500  pb-2 text-slate-500"
           
          } border-blue-900  pb-2 text-blue-500 font-semibold cursor-pointer`}>
            Companies
          </h3>
        </div>

         {
         Categories?
          <div className="flex flex-wrap mt-5">
            {
                products.map((product)=>(
                    <div key={product.id} className="flex  flex-col w-[200px] h-[150px] border-none rounded-xl  mr-3 overflow-hidden shadow-2xl bg-gray-300">
            <div className="aspect-square overflow-hidden flex items-center justify-center bg-gray-200">
                <img 
                    src={product.image} 
                    className="object-contain h-full w-full" 
                    alt="Brand image" 
                />
            </div>
             <div className="bg-white  text-xl text-center pb-3 truncate">{product.name}</div>
            </div>
                ))
            }
          </div>
          : null
         }

         {/* //company */}
         {
            Companies?
            <div className="w-full bg-white mt-5">
             <input type="text" placeholder="company search"
             className="w-full border-1 border-gray-300 rounded-full px-2 py-2"/>
            </div>
            : null
         }
        </>
    )
}

export default CategoryCompany