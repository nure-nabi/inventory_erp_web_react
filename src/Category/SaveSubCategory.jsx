import { useContext, useEffect, useState } from "react";
import { apiPostRequest, apiRequest } from "../ApiHelper/apiCall";
import toast from "react-hot-toast";
import { ModelContext } from "../Context/ContextData";

export const SaveSubCategory = ({value}) => {
  const modelValue = useContext(ModelContext);
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
   const [categories, setCategories] = useState([]);
  const [subcat,setSubCat] = useState('')
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectValue, setSelectValue] = useState("select value")
  const [subcategoryData, setSubCategoryData] = useState({
    ProductSubGrpDesc: '',
    ProductSubGrpShortName:'',
    ProductGrpId:'',
    Status: '',
    EnterBy: '',
    EnterDate: '',
    Gadget: '',
    PSGImg: ''
  
  });


    const getCurrentDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    
    return `${year}-${month}-${day}`;
  };

  const handleSelectValue = (e) =>{
    setSelectValue(e.target.value)
    alert(selectValue)
  }
//9768385560
const handleSubmit = async (e) => {
   e.preventDefault();
      const payload = {
        ProductSubGrpDesc: subcat,
        ProductSubGrpShortName:subcat,
        ProductGrpId:selectValue,
        Status: 1,
        EnterBy: 'nure',
        EnterDate: getCurrentDate(),
        Gadget: 'Pc',
        PSGImg: 'no'
      };
    
      setLoading(true);
      setError(null);
    
    try {
       const baseUrl = 'http://localhost:8000/api/saveSubCategory';
      const response = await fetch(`${baseUrl}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.success) {
       // throw new Error(`${JSON.stringify(payload)}`);
      }

      const data = await response.json();
      toast.success("Address added successfully");
      setIsModalOpen(false)
      // Handle success (e.g., show success message, redirect, etc.)
    } catch (error) {
      
      setError(JSON.stringify(payload));
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  }


  const fetchCategories = async () => {
      try {
        const baseUrl = "http://localhost:8000/api/getCategory";
        const response = await fetch(baseUrl);
        const data = await response.json(); // Parse the JSON response
  
        if (data.success) {
          const simplifiedBrands = data.category.map((category) => ({
            CategoryId: category.CategoryId,
            CategoryDesc: category.CategoryDesc,
            Status: category.Status,
            EnterDate: category.EnterDate,
            CategoryImg: category.CategoryImg,
          }));
  
          setCategories(simplifiedBrands); // Make sure you have this state setter
        } else {
          console.error("API request was not successful");
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
  
    useEffect(() => {
      fetchCategories();
    }, []); 
  

    

    return(
        <>
      <ModelContext.Provider value={false}>
         { isModalOpen && (
         <div className="fixed inset-0 bg-transparent bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Add Sub Category {modelValue}</h3>
              <form onSubmit={handleSubmit}>
                 <div className="space-y-4">
                <div>
                  <label className="block text-start text-sm font-medium text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                   // value={selectValue}
                    onChange={(e)=>{
                      handleSelectValue(e)
                    }}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500" >
                    {
                      categories.map((category,index)=>{
                        return <option key={index} value={category.CategoryId}>{category.CategoryDesc}</option>
                      })
                    }
                    
                  </select>
                </div>
                <div>
                  <label className="block text-start text-sm font-medium text-slate-700 mb-1">
                    Sub Category Name
                  </label>
                  <input
                    type="text"
                     name="categoryDesc"
                  //   value={categoryData.CategoryDesc}
                      onChange={(e)=>setSubCat(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                 <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 rounded-md text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-600 text-white rounded-md hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  disabled={loading}
                >
                 {loading ? 'Adding...' : 'Save Data'}
                </button>
                      {error && <p style={{ color: 'red' }}>{error}</p>}
              </div>
              </div>
              </form>
        </div>    
          </div>
        </div>
       )

       }
      </ModelContext.Provider>
        </>
    )

}