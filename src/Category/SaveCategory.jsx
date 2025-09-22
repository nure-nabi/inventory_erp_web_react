import { useContext, useState } from "react";
import { apiPostRequest, apiRequest } from "../ApiHelper/apiCall";
import toast from "react-hot-toast";
import { ModelContext } from "../Context/ContextData";

export const SaveCategory = ({value}) => {
  const modelValue = useContext(ModelContext);
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cat,setCat] = useState('')
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [categoryData, setCategoryData] = useState({
    CategoryDesc: '',
    Status: '',
    EnterBy: '',
    EnterDate: '',
    Gadget: '',
    CategoryImg: ''
  
  });

    const getCurrentDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    
    return `${year}-${month}-${day}`;
  };

  // if(value){
  //  //   alert(value)
  //   setIsModalOpen(value)
  
  // }
const handleSubmit = async (e) => {
   e.preventDefault();
      const payload = {
        CategoryDesc: cat,
        Status: 1,
        EnterBy: 'Nure',
        EnterDate: getCurrentDate(),
        Gadget: 'Desktop',
        CategoryImg: 'No image'
      };
    
      setLoading(true);
      setError(null);
    
    try {
       const baseUrl = 'http://localhost:8000/api/saveCategory';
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
      setError(error.message);
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  }

    return(
        <>
      <ModelContext.Provider value={false}>
         { isModalOpen && (
         <div className="fixed inset-0 bg-transparent bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Add Category {modelValue}</h3>
              <form onSubmit={handleSubmit}>
                 <div className="space-y-4">
                <div>
                  <label className="block text-start text-sm font-medium text-slate-700 mb-1">
                    Category Name
                  </label>
                  <input
                    type="text"
                     name="categoryDesc"
                  //   value={categoryData.CategoryDesc}
                      onChange={(e)=>setCat(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-start text-sm font-medium text-slate-700 mb-1">
                    Status
                  </label>
                  <select
                    defaultValue="1"
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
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