import { useEffect, useState } from "react";
import { apiRequest } from "../../ApiHelper/apiCall";
import { BiEditAlt } from "react-icons/bi";
import { MdDeleteForever } from "react-icons/md";
import toast from "react-hot-toast";

export const Godown = () => {
  const [godownList, setGodownList] = useState([]);
  const [godown,setGodown] = useState()
  const [isShowDialog, setIsShowDialog] = useState(false);
  const [isShowUpdateDialog, setIsUpdateShowDialog] = useState(false);
  const [formData, setFormData] = useState({
    GodownDesc: "",
    Status: "",
    EnterBy: "",
    EnterDate: "",
  });
  const getCurrentDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.GodownDesc) {
      alert(`Please fill in all fields.`);
      return;
    }
    try {
      const response = await apiRequest("/saveGodown", false, {
        method: "POST",
        body: JSON.stringify({
        GodownDesc: formData.GodownDesc,
        Status: "1",
        EnterBy: "nure",
        EnterDate: getCurrentDate(),
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });
     
      if (response.success) {
        console.log("Form submitted:", formData);
        setIsShowDialog(false);
        //setLoading(false);
        setFormData({ GodownDesc: "" });
        await fetchGodown();
      } else {
        toast.error(
          response?.errors[0]?.message ||
            "Failed to submit the form! Please try again later."
        );
        console.log("Form submission error:", response);
      }
    } catch (error) {
    } finally {
      // Reset after 3 seconds
    }
  };

  
  //Update unit updateGodown
  const handleUpdateSubmit = async(e) => {
   e.preventDefault();
    if (!godown.GodownDesc) {
      alert(`Please fill in all fields.`);
      return;
    }

    try {
      const response = await apiRequest(`/updateGodown/${godown.GodownId}`, false, {
        method: "POST",
        body: JSON.stringify({
          GodownDesc: godown.GodownDesc, 
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });
     
      if (response.success) {
        console.log("Form submitted:", formData);
        setIsUpdateShowDialog(false);
  
        setFormData({ GodownDesc: ""});
        await fetchGodown();
      } else {
        toast.error(
          response?.errors[0]?.message ||
            "Failed to submit the form! Please try again later."
        );
        console.log("Form submission error:", response);
      }
    } catch (error) {
      
    } finally {
      // Reset after 3 seconds
    }

   }

  const fetchGodown = async () => {
    const response = await apiRequest("/getGodown", false);

    if (response.success) {
      const storeGodown = response.data.map((godown) => ({
        GodownId: godown.GodownId,
        GodownDesc: godown.GodownDesc,
        Status: godown.Status,
        EnterBy: godown.EnterBy,
        EnterDate: godown.EnterDate,
      }));
      setGodownList(storeGodown);
      
      console.log(godownList.length.toString());
    }
  };

  useEffect(() => {
    fetchGodown();
  }, []);

  const handleRefresh = async () => {
    await fetchGodown();
  }
    // Log updates to godownList (optional)
  useEffect(() => {
    console.log("Godown list updated:", godownList.length);
  }, [godownList]);
  const handleEditClick = (godown) => {
    setGodown(godown)
    setIsUpdateShowDialog(true)
  }
  //Delete unit updateUnit
  const handleDeleteSubmit = async(godownId) => {
    try {
      const response = await apiRequest(`/deleteGodownById/${godownId}`, false, {
        method: "Delete",
        headers: {
          "Content-Type": "application/json",
        },
      });
     
      if (response.success) {
        await fetchGodown();
      } else {
        toast.error(
          response?.errors[0]?.message ||
            "Failed to submit the form! Please try again later."
        );
        console.log("Form submission error:", response);
      }
    } catch (error) {
      
    } finally {
      // Reset after 3 seconds
    }

   }

   
   //Update status unit godown
  const handleUpdateStatusSubmit = async(godown) => {
    
    try {
      const response = await apiRequest(`/updateStatusGodown/${godown.GodownId}`, false, {
        method: "POST",
        body :JSON.stringify({
          Status: godown.Status === 1 ? 0 : 1
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response.success) {
        await fetchGodown();
      } else {
        toast.error(
          response?.errors[0]?.message ||
            "Failed to submit the form! Please try again later."
        );
        console.log("Form submission error:", response);
      }
    } catch (error) {
      
    } finally {
      // Reset after 3 seconds
    }

   }
  return (
    <>
      <div className="relative flex flex-col">
        <div className="p-1">
          <div className="flex items-start justify-between bg px-2 py-1 gap-2">
            <div className="flex gap-2">
                <input
              type="button"
              value="Add New"
              onClick={() => {
                setIsShowDialog(!isShowDialog);
              }}
              className="border border-white bg-white rounded-sm px-2 py-2
                                  hover:bg-slate-200 cursor-pointer "
            />
            <input
              type="button"
              value="PDF"
              onClick={handleRefresh}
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
            <div><input
              type="button"
              value="Refresh"
              onClick={handleRefresh}
              className="border border-white bg-white rounded-sm px-2 py-2
                                  hover:bg-slate-200 cursor-pointer "
            /></div>
          </div>
        </div>
        <div className="">
            <h1 className="py-2 font-semibold text-2xl">Godown</h1>
          <table className="w-full table-fixed bg-white border border-gray-200 rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-gray-100">
                <th className="w-[50px] py-2 px-4 border-b border-gray-200 text-left">
                  S.N
                </th>
                <th className="w-[100px] py-2 px-4 border-b border-gray-200 text-left">
                  Action
                </th>
                <th className="w-[500px] py-2 px-4 border-b border-gray-200 text-left">
                  Godown
                </th>
                <th className=" py-2 px-4 border-b border-gray-200 text-left">
                  Publish
                </th>
                <th className=" py-2 px-4 border-b  border-gray-200 text-center">
                  Created
                </th>
              </tr>
            </thead>
            <tbody>
              {godownList.map((godown,index) => (
                  <tr key={godown.GodownId} className="group hover:bg-red-200">
                    <td>{index+1}</td>
                    <td className="w-[100px] py-2 px-4 border-b border-gray-200">
                      <div className=" flex w-10 mr-4 text-amber-600 opacity-100 group-hover:opacity-100 transition-opacity">
                        <MdDeleteForever
                             onClick={() => handleDeleteSubmit(godown.GodownId)}
                          className="text-xl cursor-pointer hover:text-amber-800"
                        />
                        <BiEditAlt
                           onClick={() => handleEditClick(godown)}
                          className="text-xl cursor-pointer hover:text-amber-800"
                        />
                      </div>
                    </td>
                    <td className="w-[500px] py-2 px-4 border-b min-w-[120px] border-gray-200">
                      <div className="">
                        <p className="font-medium text-slate-800 text-start">
                          {godown.GodownDesc}
                        </p>
                      </div>
                    </td>
                    <td className="py-2 px-4 border-b border-gray-200">
                      <div className="w-24 mr-4">
                        <button
                          type="button"
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-1 focus:ring-offset-2 focus:ring-emerald-400 ${
                            godown.Status === 1
                              ? "bg-emerald-900"
                              : "bg-gray-200"
                          }`}
                          onClick={() => handleUpdateStatusSubmit(godown)}
                        >
                          <span
                            className={`inline-block h-4 w-4  transform rounded-full bg-white transition-transform ${
                              godown.Status === 1
                                ? "translate-x-6"
                                : "translate-x-1"
                            }`}
                          />
                        </button>
                      </div>
                    </td>
                    <td className="text-center py-2 px-4 border-b border-gray-200">
                      {godown.EnterDate}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* Add Godown */}
        {isShowDialog && (
          <div className="absolute inset-0 flex items-start justify-center">
            <div className="bg-white rounded-lg shadow-xl max-w-md">
              <div className="p-6">
                <h1 className="text-lg font-semibold text-slate-800 mb-4">
                  Add Godown
                </h1>
                <form onSubmit={handleSubmit}>
                  <div className="space-y-3">
                    <input
                      value={formData.GodownDesc}
                      name="GodownDesc"
                      onChange={handleChange}
                      type="text"
                      placeholder="Enter godown name"
                      className="focus:outline-none px-3 py-2 border border-slate-200 w-full rounded focus:border-1 focus:border-amber-500"
                    />

                    <div className="flex justify-end mt-2">
                      <div className="flex gap-5">
                        <button
                          type="button"
                          className="ring px-2 py-1 cursor-pointer rounded shadow-md hover:bg-slate-500 hover:text-white  hover:ring-slate-100  ring-slate-400"
                          onClick={() => setIsShowDialog(false)}
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="ring px-4 py-1 cursor-pointer rounded shadow-md hover:bg-orange-400 focus:outline-none hover:text-white  ring-slate-400 hover:ring-slate-100"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
         {/* Add Godown */}
        {isShowUpdateDialog && (
          <div className="absolute inset-0 flex items-start justify-center">
            <div className="bg-white rounded-lg shadow-xl max-w-md">
              <div className="p-6">
                <h1 className="text-lg font-semibold text-slate-800 mb-4">
                  Add Godown
                </h1>
                <form onSubmit={handleUpdateSubmit}>
                  <div className="space-y-3">
                    <input
                      value={godown.GodownDesc}
                      name="GodownDesc"
                      onChange={(e)=>{
                         const newGodown = e.target.value
                      setGodown((prev) => ({
                        ...prev,
                        GodownDesc: newGodown
                      }))
                      }}
                      type="text"
                      placeholder="Enter godown name"
                      className="focus:outline-none px-3 py-2 border border-slate-200 w-full rounded focus:border-1 focus:border-amber-500"
                    />

                    <div className="flex justify-end mt-2">
                      <div className="flex gap-5">
                        <button
                          type="button"
                          className="ring px-2 py-1 cursor-pointer rounded shadow-md hover:bg-slate-500 hover:text-white  hover:ring-slate-100  ring-slate-400"
                          onClick={() => setIsUpdateShowDialog(false)}
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="ring px-4 py-1 cursor-pointer rounded shadow-md hover:bg-orange-400 focus:outline-none hover:text-white  ring-slate-400 hover:ring-slate-100"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
