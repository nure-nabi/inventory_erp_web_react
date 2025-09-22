import { useEffect, useState } from "react";
import { apiRequest } from "../../ApiHelper/apiCall";
import { MdDeleteForever } from "react-icons/md";
import { BiEditAlt } from "react-icons/bi";
import toast from "react-hot-toast";

export const Unit = () => {
  const [unitList, setUnitList] = useState([]);
  const [isShowDialog, setIsShowDialog] = useState(false)
  const [isUnit,setUnit] = useState()
  const [isStatus,setStatus] = useState(false)
  const [isShowUpdateDialog, setIsUpdateShowDialog] = useState(false)
  const [formData, setFormData] = useState({
    UnitDesc: "",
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
        ...formData,[e.target.name] : e.target.value
    })
  }
   

   const handleSubmit = async(e) => {
   e.preventDefault();
    if (!formData.UnitDesc) {
      alert(`Please fill in all fields.`);
      return;
    }

    try {
      const response = await apiRequest("/saveUnit", false, {
        method: "POST",
        body: JSON.stringify({
          UnitDesc: formData.UnitDesc, 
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
        setFormData({ UnitDesc: ""});
        await fetchUnit();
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

   const fetchUnit = async () => {
      const response = await apiRequest("/getUnit", false);
      if (response.success) {
        const storeUnit = response.data.map((unit) => ({
          UnitId: unit.UnitId,
          UnitDesc: unit.UnitDesc,
          Status: unit.Status,
          EnterBy: unit.EnterBy,
          EnterDate: unit.EnterDate,
        }));

        setUnitList(storeUnit);
        console.log(unitList.length.toString());
      }
    };

  useEffect(() => {
    fetchUnit();
  }, []);
  

  const handleEditClick = (unit) => {
   setUnit(unit)
   setIsUpdateShowDialog(true)
  }

  //Update unit updateUnit
  const handleUpdateSubmit = async(e) => {
   e.preventDefault();
    if (!isUnit.UnitDesc) {
      alert(`Please fill in all fields.`);
      return;
    }

    try {
      const response = await apiRequest(`/updateUnit/${isUnit.UnitId}`, false, {
        method: "POST",
        body: JSON.stringify({
          UnitDesc: isUnit.UnitDesc, 
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });
     
      if (response.success) {
        console.log("Form submitted:", formData);
        setIsUpdateShowDialog(false);
  
        setFormData({ UnitDesc: ""});
        await fetchUnit();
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

   //Delete unit updateUnit
  const handleDeleteSubmit = async(unitId) => {
    try {
      const response = await apiRequest(`/deleteUnitById/${unitId}`, false, {
        method: "Delete",
        headers: {
          "Content-Type": "application/json",
        },
      });
     
      if (response.success) {
        await fetchUnit();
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

   //Update status unit updateUnit
  const handleUpdateStatusSubmit = async(unit) => {
    
    try {
      const response = await apiRequest(`/updateStatusUnit/${unit.UnitId}`, false, {
        method: "POST",
        body :JSON.stringify({
          Status: unit.Status === 1 ? 0 : 1
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });
     
      if (response.success) {
        await fetchUnit();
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
    
     <div className="relative flex flex-col">
         <div className="p-1">
          <div className="flex items-start justify-start bg px-2 py-1 gap-2">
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
      <div className="">
        <h1 className="py-2 font-semibold text-2xl">Unit</h1>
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
                Unit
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
            {unitList.map((unit, index) => (
              <tr key={unit.UnitId} className="group hover:bg-red-200">
                <td>{index+1}</td>
                <td className="w-[100px] py-2 px-4 border-b border-gray-200">
                  <div className=" flex w-10 mr-4 text-amber-600 opacity-100 group-hover:opacity-100 transition-opacity">
                    <MdDeleteForever
                       onClick={() => handleDeleteSubmit(unit.UnitId)}
                      className="text-xl cursor-pointer hover:text-amber-800"
                    />
                    <BiEditAlt
                         onClick={() => handleEditClick(unit)}
                      className="text-xl cursor-pointer hover:text-amber-800"
                    />
                  </div>
                </td>
                <td className="w-[500px] py-2 px-4 border-b min-w-[120px] border-gray-200">
                  <div className="">
                    <p className="font-medium text-slate-800 text-start">
                      {unit.UnitDesc}
                    </p>
                  </div>
                </td>
                <td className="py-2 px-4 border-b border-gray-200">
                  <div className="w-24 mr-4">
                    <button
                      type="button"
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-1 focus:ring-offset-2 focus:ring-emerald-400 ${
                        unit.Status === 1 ? "bg-emerald-900" : "bg-gray-200"
                      }`}
                         onClick={() => handleUpdateStatusSubmit(unit)}
                    >
                      <span
                        className={`inline-block h-4 w-4  transform rounded-full bg-white transition-transform ${
                          unit.Status === 1 ? "translate-x-6" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>
                </td>
                <td className="text-center py-2 px-4 border-b border-gray-200">
                  
                    {unit.EnterDate}
                  
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
       {/* Add Unit */}
      {isShowDialog && (
        <div className="absolute inset-0 flex items-start justify-center">
          <div className="bg-white rounded-lg shadow-xl max-w-md">
            <div className="p-6">
              <h1 className="text-lg font-semibold text-slate-800 mb-4">
                Add Unit
              </h1>
              <form onSubmit={handleSubmit}>
                <div className="space-y-3">
                  <input
                    value={formData.UnitDesc}
                    name="UnitDesc"
                    onChange={handleChange}
                    type="text"
                    placeholder="Enter unit name"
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
      {/* Add Unit */}
      {isShowUpdateDialog && (
        <div className="absolute inset-0 flex items-start justify-center">
          <div className="bg-white rounded-lg shadow-xl max-w-md">
            <div className="p-6">
              <h1 className="text-lg font-semibold text-slate-800 mb-4">
                Update Unit
              </h1>
              <form onSubmit={handleUpdateSubmit}>
                <div className="space-y-3">
                  <input
                    value={isUnit.UnitDesc}
                    name="UnitDesc"
                    onChange={(e) => {
                      const newUnit = e.target.value
                      setUnit((prev) => ({
                        ...prev,
                        UnitDesc: newUnit
                      }))
                    }}
                    type="text"
                    placeholder="Enter ledger name"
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
  );
};
