import _ from 'lodash'
export const Pagination = ({items, pageSize, currentPage, onPageChange}) =>{
    
   //https://www.youtube.com/watch?v=3VSKXOA-hew
    const pageCount = items / pageSize;
     
    //if(Math.ceil(pageCount) == 1) return null;
   // alert(pageCount)
    const page = _.range(1, pageCount + 1)
   
    return(
        <>
        <nav>
        <ul className="flex items-center justify-end -space-x-px h-8 text-sm">
           {
            page.map((page)=>(
           <li key={page}>
                        <a
                            onClick={() => onPageChange(page)}
                            className={`flex items-center justify-center px-3 h-8 leading-tight 
                                ${page === currentPage 
                                    ? "text-blue-600 bg-blue-50 border border-blue-300 hover:bg-blue-100 hover:text-blue-700" 
                                    : "text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700"
                                }`}
                            href="#"
                        
                        >
                            {page}
                        </a>
                    </li>
            ))
           }
        </ul>
        </nav>
        </>
    )
}