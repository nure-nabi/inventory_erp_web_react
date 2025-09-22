import { useContext, useEffect, useState } from "react";
import { apiRequest } from "../ApiHelper/apiCall";
import { BiEditAlt } from "react-icons/bi";
import toast from "react-hot-toast";
import { TiDelete } from "react-icons/ti";
import { FiDelete } from "react-icons/fi";
import { MdDeleteForever } from "react-icons/md";
import { ModelContext } from "../Context/ContextData";
import { SaveSubCategory } from "./SaveSubCategory";

export const ShowSubCategory = ({value}) => {
  const modelValue = useContext(ModelContext);
  const [subcategories, setSubCategories] = useState([]);
   const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [editingSubCategory, setEditingSubCategory] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [subcat, setSubCat] = useState("");
  const [isNewModalOpen, setNewIsModalOpen] = useState(true);
  const [categoryData, setCategoryData] = useState({
    CategoryDesc: "",
  });

 

  const handleSave = (updatedData) => {
    // Add your save logic here saveCategory
    console.log("Saved:", updatedData);
    setIsModalOpen(false);
  };

  useEffect(() => {
      const fetchCategories = async () => {
      try {
        const response = await apiRequest("/getCategory", false, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (response.success) {
          const simplifiedCategory = response.category.map((cat) => ({
            CategoryId: cat.CategoryId,
            CategoryDesc: cat.CategoryDesc,
            Status: cat.Status,
            EnterDate: cat.EnterDate,
            CategoryImg: cat.CategoryImg
          }));
  
          setCategories(simplifiedCategory); // Make sure you have this state setter
        } else {
          console.error("API request was not successful");
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
      fetchCategories();
    }, []); 
  
 const fetchSubCategories = async () => {
      try {
        setLoading(true);
        const response = await apiRequest(`/getCateSubAll`, false, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
       
        if (response.success) {
         const subCategory = response.data.map((subcategory)=>({
          ProductSubGrpId: subcategory.ProductSubGrpId,
          ProductSubGrpDesc: subcategory.ProductSubGrpDesc,
          ProductGrpId: subcategory.ProductGrpId,
          Status: subcategory.Status,
          EnterDate: subcategory.EnterDate,
          PSGImg: subcategory.PSGImg,
          CategoryId:subcategory.category.CategoryId,
          CategoryDesc:subcategory.category.CategoryDesc
        }))
           
        console.log(subCategory)
          
          setSubCategories(subCategory); // Make sure you have this state setter
        
        } else {
          setError("API request was not successful");
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setError("Error fetching categories: " + error.message);
      } finally {
        setLoading(false);
      }
    };
   useEffect(() => {
    fetchSubCategories();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading categories...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="bg-white p-6 rounded-xl shadow-lg max-w-md mx-4">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Error Loading Data</h2>
          <p className="text-gray-600">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }


 const handleEditClick = (subcategory) => {
    setEditingSubCategory(subcategory);
    setIsModalOpen(true);
  };
  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ProductSubGrpDesc: subcat,
    };
   setLoading(true);
    setError(null);
    try {
      const response = await apiRequest(`/updateSubCategory/${editingSubCategory.ProductSubGrpId}`, false, {
          method: "POST",
          body:JSON.stringify(payload),
          headers: {
            "Content-Type": "application/json",
          },
        });
      if (!response.success) {
        throw new Error(response.message || "Failed to update category");
      }

      if (response.success) {
        setIsModalOpen(false);
        setNewIsModalOpen(false)
        await fetchSubCategories(); // Wait for the categories to refresh
      }
    } catch (error) {
      setError(error.message);
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };
  const handleDeleteSubmit = async (subcategory) => {
    try {
      const response = await apiRequest(`/deleteSubCategoryById/${subcategory.ProductSubGrpId}`, false, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        });
      if (!response.success) {
        throw new Error(response.message || "Failed to update category");
      }

      if (response.success) {
        setNewIsModalOpen(false);
        setLoading(false);
        await fetchSubCategories(); // Wait for the categories to refresh
      }
    } catch (error) {
     // setError(error.message);
      console.error("Error:", error);
    } finally {
      //setLoading(false);
    }
  };
  const handleUpdateStatusSubmit = async (subcategory) => {
    const statusload = {
      Status: subcategory.Status === 1 ? 0 : 1,
    };
    setLoading(false);
   // setError(null);
    try {
      
     const response = await apiRequest(`/updateStatusSubCategory/${subcategory.     ProductSubGrpId}`, false, {
          method: "POST",
          body:JSON.stringify(statusload),
          headers: {
            "Content-Type": "application/json",
          },
        });
      if (!response.success) {
        throw new Error(data.message || "Failed to update category");
      }

      if (response.success) {
        setNewIsModalOpen(false);
        setLoading(false);
        await fetchSubCategories(); // Wait for the categories to refresh
      }
    } catch (error) {
     // setError(error.message);
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
     <ModelContext.Provider value={isNewModalOpen}>
       {
        <div className="border border-slate-200 rounded-lg overflow-hidden shadow-sm">
          {/* Header Row */}
          <div className="p-1">
            <div className="flex items-start justify-start bg px-2 py-1 gap-2">
            <input
              type="button"
              value="Add New"
              onClick={() => {
                setNewIsModalOpen(!isNewModalOpen);
              }}
              className="border border-white bg-white rounded-sm px-2 py-2
                  hover:bg-slate-200 cursor-pointer "
            />
            <input
              type="button"
              value="PDF"
              onClick={() => {
                //setNewIsModalOpen(!isNewModalOpen);
              }}
              className="border border-white bg-white rounded-sm px-2 py-2
                  hover:bg-slate-200 cursor-pointer "
            />
             <input
              type="button"
              value="Exel"
              onClick={() => {
                //setNewIsModalOpen(!isNewModalOpen);
              }}
              className="border border-white bg-white rounded-sm px-2 py-2
                  hover:bg-slate-200 cursor-pointer "
            />
          </div>
          </div>
          <div className="flex flex-col">
            <h1 className="p-2 font-semibold text-2xl text-slate-500">{value}</h1>
            <div className="flex items-center bg-amber-100 p-3 border-b border-slate-200">
            <div className="w-4 mr-4"></div>
            <div className="w-8 mr-4"></div>

            <div className="flex font-semibold text-slate-700">Image</div>
            <div className="flex-1 min-w-[150px] font-semibold text-slate-700">
              Sub Category {modelValue}
            </div>
            <div className="w-24 mr-4 font-semibold text-slate-700">Status</div>
            <div className="w-24 font-semibold text-slate-700">Date</div>
          </div>
          </div>

          {/* Data Rows */}
          {subcategories.map((subcategory, catIndex) => (
            <div
              key={catIndex}
              className="group hover:bg-red-100 transition-colors duration-200 bg-white border-b-1 border-slate-200"
            >
                <div  className="flex items-center p-3 border-b border-slate-100 last:border-b-0">
                {/* Edit Icon (visible on hover) */}
                <div className="w-4 mr-4 text-amber-600  group-hover:opacity-100 transition-opacity">
                  <MdDeleteForever
                     onClick={() => handleDeleteSubmit(subcategory)}
                    className="text-xl cursor-pointer hover:text-amber-800"
                  />
                </div>
                <div className="w-8 mr-4 text-amber-600  group-hover:opacity-100 transition-opacity">
                  <BiEditAlt
                     onClick={() => handleEditClick(subcategory)}
                    className="text-xl cursor-pointer hover:text-amber-800"
                  />
                </div>
                <div className="flex font-semibold text-slate-700 w-[50px] h-[25px]">
                  <img src="https://i01.appmifile.com/webfile/globalimg/products/m/redmi-note-9/s1phoneend.png" />
                </div>
                {/* Category Description */}
                <div className="flex-1 min-w-[150px]">
                  <p className="font-medium text-slate-800">
                    {`${subcategory.ProductSubGrpDesc}`}
                  </p>
                </div>

                {/* Status with badge styling */}
                <div className="w-24 mr-4">
                  <button
                    type="button"
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-1 focus:ring-offset-2 focus:ring-emerald-400 ${
                      subcategory.Status === 1 ? "bg-emerald-900" : "bg-gray-200"
                    }`}
                     onClick={() => handleUpdateStatusSubmit(subcategory)}
                  >
                    <span
                      className={`inline-block h-4 w-4  transform rounded-full bg-white transition-transform ${
                        subcategory.Status === 1
                          ? "translate-x-6"
                          : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                {/* Enter Date */}
                <div className="w-24 text-sm text-slate-500">
                  {new Date(subcategory.EnterDate).toLocaleDateString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      }
     {/* Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-transparent bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">
                Edit Sub Category
              </h3>

              <form onSubmit={handleUpdateSubmit}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-start text-sm font-medium text-slate-700 mb-1">
                    Sub Category Name
                    </label>
                    <input
                      type="text"
                      defaultValue={editingSubCategory?.ProductSubGrpDesc}
                      onChange={(e) => setSubCat(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  <div>
                  <label className="block text-start text-sm font-medium text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                  //  value={editingSubCategory?.ProductGrpId || ""} // Use CategoryId for value matching
                    onChange={(e) => {
                      handleSelectValue(e);
                    }}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    <option value={editingSubCategory?.subcategories} >{editingSubCategory?.CategoryDesc}</option>
                    {categories.map((category, index) => (
                      <option key={index} value={category.CategoryId}>
                        {category.CategoryDesc}
                      </option>
                    ))}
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
                    >
                      Save Change
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
       {/* New Modal */}
      {isNewModalOpen && <SaveSubCategory value={isNewModalOpen} />}
     </ModelContext.Provider>
    </>
  );
};
