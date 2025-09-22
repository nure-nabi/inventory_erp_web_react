function TopCategory(){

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
        // {
        //     'id':'2',
        //     'name':"Vivo nine",
        //     'company':"Vivo",
        //     'model':"1230",
        //     'image':'https://exstatic-in.vivo.com/Yg9VjLb5Z7ptsvQD/1674638135033/724f119743d21047a82d79554730bfe8.png'
        // },
        // {
        //     'id':'2',
        //     'name':"Vivo nine",
        //     'company':"Vivo",
        //     'model':"1230",
        //     'image':'https://exstatic-in.vivo.com/Yg9VjLb5Z7ptsvQD/1674638135033/724f119743d21047a82d79554730bfe8.png'
        // },
        // {
        //     'id':'2',
        //     'name':"Vivo nine",
        //     'company':"Vivo",
        //     'model':"1230",
        //     'image':'https://exstatic-in.vivo.com/Yg9VjLb5Z7ptsvQD/1674638135033/724f119743d21047a82d79554730bfe8.png'
        // },
        // {
        //     'id':'2',
        //     'name':"Vivo nine",
        //     'company':"Vivo",
        //     'model':"1230",
        //     'image':'https://exstatic-in.vivo.com/Yg9VjLb5Z7ptsvQD/1674638135033/724f119743d21047a82d79554730bfe8.png'
        // },   
    ]

    return(
        <>
        <div className="font-bold text-xl flex flex-row bg-white mt-2">Top Categories</div>
        <div className="flex bg-white py-2">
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
        </>
    )
}
export default TopCategory