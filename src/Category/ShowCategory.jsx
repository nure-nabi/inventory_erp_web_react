import { useContext, useEffect, useState } from "react";
import { apiRequest } from "../ApiHelper/apiCall";
import { BiEditAlt } from "react-icons/bi";
import { SaveCategory } from "./SaveCategory";
import toast from "react-hot-toast";
import { TiDelete } from "react-icons/ti";
import { FiDelete } from "react-icons/fi";
import { MdDeleteForever } from "react-icons/md";
import { ModelContext } from "../Context/ContextData";

export const ShowCategory = ({value}) => {
  const modelValue = useContext(ModelContext);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [editingCategory, setEditingCategory] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [cat, setCat] = useState("");
  const [isNewModalOpen, setNewIsModalOpen] = useState(true);
  const [categoryData, setCategoryData] = useState({
    CategoryDesc: "",
  });

  const handleEditClick = (category) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  };

  const handleSave = (updatedData) => {
    // Add your save logic here saveCategory
    console.log("Saved:", updatedData);
    setIsModalOpen(false);
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      CategoryDesc: cat,
    };
    setLoading(true);
    setError(null);
    try {
      const baseUrl = `http://localhost:8000/api/updateCategory/${editingCategory.CategoryId}`;
      const response = await fetch(`${baseUrl}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!data.success) {
        throw new Error(data.message || "Failed to update category");
      }

      if (data.success) {
        setIsModalOpen(false);
        await fetchCategories(); // Wait for the categories to refresh
      }
    } catch (error) {
      setError(error.message);
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSubmit = async (category) => {
    setLoading(true);
    setError(null);
    try {
      const baseUrl = `http://localhost:8000/api/deleteCategoryById/${category.CategoryId}`;
      const response = await fetch(`${baseUrl}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      if (!data.success) {
        throw new Error(data.message || "Failed to update category");
      }

      if (data.success) {
        setIsModalOpen(false);
        await fetchCategories(); // Wait for the categories to refresh
      }
    } catch (error) {
      setError(error.message);
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatusSubmit = async (category) => {
    const statusload = {
      Status: category.Status === 1 ? 0 : 1,
    };
    setLoading(true);
    setError(null);
    try {
      const baseUrl = `http://localhost:8000/api/updateStatusCategory/${category.CategoryId}`;
      const response = await fetch(`${baseUrl}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(statusload),
      });
      const data = await response.json();
      if (!data.success) {
        throw new Error(data.message || "Failed to update category");
      }

      if (data.success) {
        setIsModalOpen(false);
        await fetchCategories(); // Wait for the categories to refresh
      }
    } catch (error) {
      setError(error.message);
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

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
  }, []); // Empty dependency  array means this runs once on mount// Don't forget the dependency array

 // alert(modelValue)
 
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
            <div className="w-4 mr-4">Action</div>
            <div className="w-8 mr-4"></div>

            <div className="flex font-semibold text-slate-700">Image</div>
            <div className="flex-1 min-w-[150px] font-semibold text-slate-700">
              Category {modelValue}
            </div>
            <div className="w-24 mr-4 font-semibold text-slate-700">Publish</div>
            <div className="w-24 font-semibold text-slate-700">Created</div>
          </div>
          </div>

          {/* Data Rows */}
          {categories.map((category, index) => (
            <div
              key={index}
              className="group hover:bg-red-100 transition-colors duration-200 bg-white border-b-1 border-slate-200"
            >
              <div className="flex items-center p-3 border-b border-slate-100 last:border-b-0">
                {/* Edit Icon (visible on hover) */}
                <div className="w-4 mr-4 text-amber-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  <MdDeleteForever
                    onClick={() => handleDeleteSubmit(category)}
                    className="text-xl cursor-pointer hover:text-amber-800"
                  />
                </div>
                <div className="w-8 mr-4 text-amber-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  <BiEditAlt
                    onClick={() => handleEditClick(category)}
                    className="text-xl cursor-pointer hover:text-amber-800"
                  />
                </div>
                <div className="flex font-semibold text-slate-700 w-[50px] h-[25px]">
                  <img src="https://i01.appmifile.com/webfile/globalimg/products/m/redmi-note-9/s1phoneend.png" />
                </div>
                {/* Category Description */}
                <div className="flex-1 min-w-[150px]">
                  <p className="font-medium text-slate-800">
                    {category.CategoryDesc}
                  </p>
                </div>

                {/* Status with badge styling */}
                <div className="w-24 mr-4">
                  <button
                    type="button"
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-1 focus:ring-offset-2 focus:ring-emerald-400 ${
                      category.Status === 1 ? "bg-emerald-900" : "bg-gray-200"
                    }`}
                    onClick={() => handleUpdateStatusSubmit(category)}
                  >
                    <span
                      className={`inline-block h-4 w-4  transform rounded-full bg-white transition-transform ${
                        category.Status === 1
                          ? "translate-x-6"
                          : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                {/* Enter Date */}
                <div className="w-24 text-sm text-slate-500">
                  {new Date(category.EnterDate).toLocaleDateString()}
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
                Edit Category
              </h3>

              <form onSubmit={handleUpdateSubmit}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-start text-sm font-medium text-slate-700 mb-1">
                      Category Name
                    </label>
                    <input
                      type="text"
                      defaultValue={editingCategory?.CategoryDesc}
                      onChange={(e) => setCat(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-start text-sm font-medium text-slate-700 mb-1">
                      Status
                    </label>
                    <select
                      defaultValue={editingCategory?.Status}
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
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      {/* New Modal */}
      {isNewModalOpen && <SaveCategory value={isNewModalOpen} />}
     </ModelContext.Provider>
    </>
  );
};
