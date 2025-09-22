function ImageSlider(){
    const imageslider = [
        {
            'image':'https://cdn.gadgetbytenepal.com/wp-content/uploads/2025/01/Samsung-Gslaxy-S25-.jpg'
        },
         {
            'image':'https://exstatic-in.vivo.com/Yg9VjLb5Z7ptsvQD/1674638135033/724f119743d21047a82d79554730bfe8.png'
        },
         {
            'image':'https://i01.appmifile.com/webfile/globalimg/products/m/redmi-note-9/s1phoneend.png'
        }
    ]
    return(
        <>
        <div className="h-[200px] overflow-hidden rounded-lg shadow-lg relative">
         {
            imageslider.map((image,index)=>(
                 <div key={index} className="absolute inset-0 transition-opacity duration-1000 ease-in-out">
           <img
            src={image.image}
            alt="Slider"
            className="w-full h-full object-cover cursor-pointer select-none"
           />
          </div>
            ))
         }
        </div>
        </>
    )
}

export default ImageSlider