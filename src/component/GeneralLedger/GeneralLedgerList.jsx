import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { BiEditAlt } from "react-icons/bi";
import { MdDeleteForever } from "react-icons/md";
import { apiRequest } from "../../ApiHelper/apiCall";
import { Pagination } from "../../utils/Pagination";
import { Paginate } from "../../utils/Paginate";

export const GeneralLedgerList = ({ value }) => {
  const [ledgerlist, setLedgerlist] = useState([]);
  const [ledgerValueUpdate, setledgerValueUpdate] = useState();
  const [isAddLedger, setIsAddLedger] = useState(false);
  const [isUpdateLedger, setIsUpdateLedger] = useState(false);
  const [gender, setGender] = useState("male");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    LedgerId: "",
    GlDesc: "",
    GlCategory: "",
    Address: "",
    MobileNo: "",
    Email: "",
    DOB: "",
    Gender: "male",
  });
  useEffect(() => {
    console.log("Current Gender:", ledgerValueUpdate?.Gender);
  }, [ledgerValueUpdate]);
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleEditClick = (e) => {
    setledgerValueUpdate(e);
    setIsUpdateLedger(true);
  };
  const fetchLedger = async () => {
    try {
        setLoading(true);
      const baseUrl = "http://localhost:8000/api/getLedger";
      const response = await fetch(baseUrl);
      const data = await response.json(); // Parse the JSON response


      if (data.success) {
        const ledgerlist = data.data.map((ledger) => ({
          LedgerId: ledger.LedgerId,
          GlDesc: ledger.GlDesc,
          GlCategory: ledger.GlCategory,
          MobileNo: ledger.MobileNo,
          Address: ledger.Address,
          Email: ledger.Email,
          Gender: ledger.Gender,
          DOB: ledger.DOB,
          Status: ledger.Status,
          EnterDate: ledger.EnterDate,
          GLImage: ledger.GLImage,
        }));

       

        setLedgerlist(ledgerlist); // Make sure you have this state setter
      } else {
        console.error("API request was not successful");
      }
      
    } catch (error) {
        console.error("Error fetching data:", error);
        setError("Error fetching categories: " + error.message);
      } finally {
        setLoading(false);
      }
  };

  useEffect(() => {
    fetchLedger();
    
  }, []);
  // if (loading) {
  //   return (
  //     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
  //       <div className="text-center">
  //         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
  //         <p className="mt-4 text-gray-600">Loading categories...</p>
  //       </div>
  //     </div>
  //   );
  // }

  // if (error) {
  //   return (
  //     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
  //       <div className="bg-white p-6 rounded-xl shadow-lg max-w-md mx-4">
  //         <div className="text-red-500 text-5xl mb-4">⚠️</div>
  //         <h2 className="text-xl font-bold text-gray-900 mb-2">Error Loading Data</h2>
  //         <p className="text-gray-600">{error}</p>
  //         <button 
  //           onClick={() => window.location.reload()}
  //           className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
  //         >
  //           Try Again
  //         </button>
  //       </div>
  //     </div>
  //   );
  // }
  const getCurrentDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.GlDesc || !formData.GlCategory || !formData.MobileNo) {
      alert(`Please fill in all fields.  ${formData.GlCategory}`);
      // toast.error("Please fill in all fields.");
      return;
    }
    // if (!/\S+@\S+\.\S+/.test(formData.Email)) {
    //   toast.error("Please enter a valid email address.");
    //   return;
    // }

    setLoading(true);
    setError(null);

    const loadData = ({
          GlDesc: formData.GlDesc,
          GlCategory: formData.GlCategory,
          SalesmanId: "1",
          CreditLimit: "1000",
          Address: formData.Address,
          MobileNo: formData.MobileNo,
          Email: formData.Email,
          DOB: formData.DOB,
          Gender: gender,
          Status: "1",
          EnterBy: "nure",
          EnterDate: getCurrentDate(),
          Gadget: "Pc",
    })

    try {
      const response = await apiRequest("/saveGeneralLedger", false, {
        method: "POST",
        body: JSON.stringify(loadData),
        headers: {
          "Content-Type": "application/json",
        },
      });

     // alert(JSON.stringify(loadData))
      if (response.success) {
        console.log("Form submitted:", formData);
        setIsAddLedger(false);
        setLoading(false);
        setFormData({ GlDesc: "", GlCategory: "", MobileNo: "" });
        await fetchLedger();
      } else {
        toast.error(
          response?.errors[0]?.message ||
            "Failed to submit the form! Please try again later."
        );
        console.log("Form submission error:", response);
      }
    } catch (error) {
      setLoading(false);
      console.log("Error submitting form:", error);
      toast.error("Failed to submit the form. Please try again later.");
    } finally {
      setLoading(false);
      setTimeout(() => {
        setError(false);
      }, 3000); // Reset after 3 seconds
    }
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Prepare the update data directly from current states
    const updataData = {
      GlDesc: ledgerValueUpdate.GlDesc,
      GlCategory:
        formData.GlCategory === ""
          ? ledgerValueUpdate.GlCategory
          : formData.GlCategory,
      MobileNo:
        formData.MobileNo === ""
          ? ledgerValueUpdate.MobileNo
          : formData.MobileNo,
      Address:
        formData.Address === "" ? ledgerValueUpdate.Address : formData.Address,
      Email: formData.Email === "" ? ledgerValueUpdate.Email : formData.Email,
      DOB: date === "" ? ledgerValueUpdate.DOB : date,
      Gender: ledgerValueUpdate.Gender, // Use current value directly
    };

    try {
      const response = await apiRequest(
        `/updateLedger/${ledgerValueUpdate.LedgerId}`,
        false,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updataData),
        }
      );

      if (response.success) {
        await fetchLedger();
        setIsUpdateLedger(false);
        // Reset form after successful submission if needed
        setFormData({
          LedgerId: "",
          GlDesc: "",
          GlCategory: "",
          Address: "",
          MobileNo: "",
          Email: "",
          DOB: "",
          Gender: "",
        });
      }
    } catch (error) {
      setLoading(false);
      console.log("Error submitting form:", error);
      toast.error("Failed to submit the form. Please try again later.");
    } finally {
      setLoading(false);
      setTimeout(() => {
        setError(false);
      }, 3000);
    }
  };

  //

  const handleDeleteLedger = async (e) => {
    const response = await apiRequest(`/deleteLedgerById/${e}`, false, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.success) {
      await fetchLedger();
      alert(response.message);
    } else {
      alert(response.success);
    }
  };

  const handleLedgerStatus = async (ledger) => {
    const statusData = {
      Status: ledger.Status === 1 ? 0 : 1,
    };
    const response = await apiRequest(
      `/updateStatusLedger/${ledger.LedgerId}`,
      false,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(statusData),
      }
    );

    if (response.success) {
      await fetchLedger();
    } else {
      alert(response.success);
    }
  };

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const paginatePost = Paginate(ledgerlist, currentPage,pageSize)

  return (
    <div className="relative items-start justify-center">
      <div className="border border-slate-200 rounded-lg overflow-hidden shadow-sm h-screen w-full ">
        {/* Header Row */}
        <div className="p-1">
          <div className="flex items-start justify-start bg px-2 py-1 gap-2">
            <input
              type="button"
              value="Add New"
              onClick={() => {
                setIsAddLedger(!isAddLedger);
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
        {/* <div className="flex flex-col"> */}
        {/* <h1 className="p-2 font-semibold text-2xl text-slate-500">{value}</h1> */}
        {/* <div className="flex items-center bg-amber-100 p-3 border-b border-slate-200">
            <div className="w-4 mr-4">Action</div>
            <div className="w-8 mr-4"></div>

            <div className="flex min-w-[100px] font-semibold text-slate-700 text-start">
              Image
            </div>
            <div className="flex-1 min-w-[150px] font-semibold text-slate-700 text-start">
              Customer
            </div>
            <div className="flex-1 min-w-[100px] font-semibold text-slate-700 text-start">
              Gender
            </div>
            <div className="flex-1 min-w-[150px] font-semibold text-slate-700 text-start">
              Mobile No
            </div>
            <div className="w-24 mr-4 font-semibold text-slate-700">
              Publish
            </div>
            <div className="w-24 font-semibold text-slate-700">Date</div>
          </div> */}
        {/* </div> */}

        <div className="justify-end items-end rounded-lg space-y-3">
          <table className="w-full bg-white border border-gray-200 rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-gray-100">
                <th className="py-2 px-4 border-b border-gray-200 text-left w-12 mr-4">
                  S.N
                </th>
                <th className="py-2 px-4 border-b border-gray-200 text-left w-12 mr-4">
                  Action
                </th>
                <th className="py-2 px-4 border-b border-gray-200 text-left w-24">
                  Image
                </th>
                <th className="py-2 px-4 border-b border-gray-200 text-left min-w-[120px]">
                  Name
                </th>
                <th className="py-2 px-4 border-b border-gray-200 text-left w-24">
                  Type
                </th>
                 <th className="py-2 px-4 border-b border-gray-200 text-left w-24">
                  Gender
                </th>
                <th className="py-2 px-4 border-b border-gray-200 text-left w-32">
                  Mobile
                </th>
                <th className="py-2 px-4 border-b border-gray-200 text-left w-28">
                  Publish
                </th>
                <th className="py-2 px-4 border-b border-gray-200 text-left w-32">
                  Created
                </th>
              </tr>
            </thead>
            <tbody>
              {
                 paginatePost.map((ledger, index) => (
                  <tr className="group hover:bg-red-200">
                    <td>{index+1}</td>
                    <td className="py-2 px-4 border-b border-gray-200">
                      <div className=" flex w-10 mr-4 text-amber-600 opacity-0 group-hover:opacity-100 transition-opacity">
                        <MdDeleteForever
                          onClick={() => handleDeleteLedger(ledger.LedgerId)}
                          className="text-xl cursor-pointer hover:text-amber-800"
                        />
                        <BiEditAlt
                          onClick={() => handleEditClick(ledger)}
                          className="text-xl cursor-pointer hover:text-amber-800"
                        />
                      </div>
                    </td>
                    <td className="py-2 px-4 border-b border-gray-200">
                      <div className="flex font-semibold text-slate-700  h-[25px]">
                        <img src="https://i01.appmifile.com/webfile/globalimg/products/m/redmi-note-9/s1phoneend.png" />
                      </div>
                    </td>
                    <td  className="py-2 px-4 border-b min-w-[120px] border-gray-200">
                      <div className="">
                        <p className="font-medium text-slate-800 text-start">
                          {ledger.GlDesc}
                        </p>
                      </div>
                    </td>
                    <td className="py-2 px-4 border-b border-gray-200">
                      <div className="flex-1 ">
                        <p
                          className="font-medium text-slate-800
                          text-start"
                        >
                          {ledger.GlCategory}
                        </p>
                      </div>
                    </td>
                    <td className="py-2 px-4 border-b border-gray-200">
                      <div className="flex-1 ">
                        <p
                          className="font-medium text-slate-800
                          text-start"
                        >
                          {ledger.Gender}
                        </p>
                      </div>
                    </td>
                    <td className="py-2 px-4 border-b border-gray-200">
                      <div className="flex-1 ">
                        <p
                          className="font-medium text-slate-800
                          text-start"
                        >
                          {ledger.MobileNo}
                        </p>
                      </div>
                    </td>
                    <td className="py-2 px-4 border-b border-gray-200">
                      <div className="w-24 mr-4">
                        <button
                          type="button"
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-1 focus:ring-offset-2 focus:ring-emerald-400 ${
                            ledger.Status === 1
                              ? "bg-emerald-900"
                              : "bg-gray-200"
                          }`}
                          onClick={() => handleLedgerStatus(ledger)}
                        >
                          <span
                            className={`inline-block h-4 w-4  transform rounded-full bg-white transition-transform ${
                              ledger.Status === 1
                                ? "translate-x-6"
                                : "translate-x-1"
                            }`}
                          />
                        </button>
                      </div>
                    </td>
                    <td className="py-2 px-4 border-b border-gray-200">
                      <div className="w-24 text-sm text-slate-500">
                        {ledger.EnterDate}
                      </div>
                    </td>
                  </tr>

            
                ))
              }
            </tbody>
          </table>
          <Pagination
            items={ledgerlist.length}
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={handlePageChange}
          />
        </div>

        {/* Data Rows */}
      </div>

      {/* Add ledger */}
      {isAddLedger && (
        <div className="absolute inset-0 flex items-start justify-center">
          <div className="bg-white rounded-lg shadow-xl max-w-md">
            <div className="p-6">
              <h1 className="text-lg font-semibold text-slate-800 mb-4">
                Add Customer/Vendor
              </h1>
              <form onSubmit={handleSubmit}>
                <div className="space-y-3">
                  <input
                    value={formData.GlDesc}
                    name="GlDesc"
                    onChange={handleChange}
                    type="text"
                    placeholder="Enter ledger name"
                    className="focus:outline-none px-3 py-2 border border-slate-200 w-full rounded focus:border-1 focus:border-amber-500"
                  />

                  <select
                    className="focus:outline-none px-3 py-2 border border-slate-200 w-full rounded focus:border-1 focus:border-amber-500 cursor-pointer"
                    name="GlCategory"
                    value={formData.GlCategory || ""} // Controlled component
                    onChange={handleChange}
                  >
                    <option className="text-slate-400" disabled select value="">
                      Choose Ledger
                    </option>
                    <option value="Customer">Customer</option>
                    <option value="Vendor">Vendor</option>
                    <option value="Both">Both</option>
                  </select>

                  <input
                    type="date"
                    value={formData.DOB || ""}
                    name="DOB"
                    placeholder="Select data of birth"
                    onChange={handleChange}
                    className="focus:outline-none px-3 py-2 border border-slate-200 w-full rounded focus:border-1 focus:border-amber-500"
                  />

                  <div className="flex gap-10">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="gender"
                        value="male"
                        checked={gender === "male"}
                        onChange={() => {
                          setGender("male");
                        }}
                        class="h-4 w-4 text-amber-500 focus:ring-amber-500 border-slate-300 focus:outline-none"
                      />
                      <span className="ml-2 text-slate-300">male</span>
                    </label>

                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="gender"
                        value="female"
                        checked={gender === "female"}
                        onChange={() => {
                          setGender("female");
                        }}
                        class="h-4 w-4 text-amber-500 focus:ring-amber-500 border-slate-300 focus:outline-none"
                      />
                      <span className="ml-2 text-slate-300">female</span>
                    </label>
                  </div>

                  <input
                    type="text"
                    name="MobileNo"
                    onChange={handleChange}
                    placeholder="Enter mobile no"
                    className="focus:outline-none px-3 py-2 border border-slate-200 w-full rounded focus:border-1 focus:border-amber-500"
                  />

                  <input
                    type="text"
                    name="Email"
                    onChange={handleChange}
                    placeholder="Enter email"
                    className="focus:outline-none px-3 py-2 border border-slate-200 w-full rounded focus:border-1 focus:border-amber-500"
                  />
                  <textarea
                    name="Address"
                    onChange={handleChange}
                    placeholder="Enter address"
                    className="focus:outline-none px-3 py-2 border border-slate-200 w-full rounded focus:border-1 focus:border-amber-500"
                  ></textarea>

                  <div className="flex justify-end mt-2">
                    <div className="flex gap-5">
                      <button
                        type="button"
                        className="ring px-2 py-1 cursor-pointer rounded shadow-md hover:bg-slate-500 hover:text-white  hover:ring-slate-100  ring-slate-400"
                        onClick={() => setIsAddLedger(false)}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="ring px-4 py-1 cursor-pointer rounded shadow-md hover:bg-orange-400 focus:outline-none hover:text-white  ring-slate-400 hover:ring-slate-100"
                      >
                        {loading ? "Saveing..." : "Save"}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* update ledger */}
      {isUpdateLedger && (
        <div className="absolute inset-0 flex items-start justify-center">
          <div className="bg-white rounded-lg shadow-xl max-w-md">
            <div className="p-6">
              <h1 className="text-lg font-semibold text-slate-800 mb-4">
                Update Customer/Vendor
              </h1>
              <form onSubmit={handleUpdateSubmit}>
                <div className="space-y-3">
                  <input
                    value={ledgerValueUpdate.GlDesc}
                    name="GlDesc"
                    onChange={(e) => {
                      const newGl = e.target.value;
                      setledgerValueUpdate((prev) => ({
                        ...prev,
                        GlDesc: newGl,
                      }));
                    }}
                    type="text"
                    placeholder="Enter ledger name"
                    className="focus:outline-none px-3 py-2 border border-slate-200 w-full rounded focus:border-1 focus:border-amber-500"
                  />

                  <select
                    className="focus:outline-none px-3 py-2 border border-slate-200 w-full rounded focus:border-1 focus:border-amber-500 cursor-pointer"
                    name="GlCategory"
                    value={
                      formData.GlCategory === ""
                        ? ledgerValueUpdate.GlCategory
                        : formData.GlCategory
                    }
                    onChange={handleChange}
                  >
                    <option value="" disabled>
                      Select an option
                    </option>
                    <option value="Customer">Customer</option>
                    <option value="Vendor">Vendor</option>
                    <option value="Both">Both</option>
                  </select>

                  <input
                    type="date"
                    value={date === "" ? ledgerValueUpdate.DOB : date}
                    name="DOB"
                    onChange={(e) => {
                      setDate(e.target.value);
                    }}
                    className="focus:outline-none px-3 py-2 border border-slate-200 w-full rounded focus:border-1 focus:border-amber-500"
                  />

                  <div className="flex gap-10">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="Gender"
                        value="male"
                        checked={ledgerValueUpdate?.Gender === "male"} // Use optional chaining in case `ledgerValueUpdate` is undefined
                        onChange={(e) => {
                          const newGender = e.target.value;
                          setledgerValueUpdate((prev) => ({
                            ...prev,
                            Gender: newGender,
                          }));
                        }}
                        className="h-4 w-4 text-amber-500 focus:ring-amber-500 border-slate-300 focus:outline-none"
                      />
                      <span className="ml-2 text-slate-300">male</span>
                    </label>

                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="Gender"
                        value="female"
                        checked={ledgerValueUpdate?.Gender === "female"}
                        onChange={(e) => {
                          const newGender = e.target.value;
                          setledgerValueUpdate((prev) => ({
                            ...prev,
                            Gender: newGender,
                          }));
                        }}
                        className="h-4 w-4 text-amber-500 focus:ring-amber-500 border-slate-300 focus:outline-none"
                      />
                      <span className="ml-2 text-slate-300">female</span>
                    </label>
                  </div>

                  <input
                    type="text"
                    value={
                      formData.MobileNo === ""
                        ? ledgerValueUpdate.MobileNo
                        : formData.MobileNo
                    }
                    name="MobileNo"
                    onChange={handleChange}
                    placeholder="Enter mobile no"
                    className="focus:outline-none px-3 py-2 border border-slate-200 w-full rounded focus:border-1 focus:border-amber-500"
                  />

                  <input
                    type="text"
                    name="Email"
                    value={
                      formData.Email === ""
                        ? ledgerValueUpdate.Email
                        : formData.Email
                    }
                    onChange={handleChange}
                    placeholder="Enter email"
                    className="focus:outline-none px-3 py-2 border border-slate-200 w-full rounded focus:border-1 focus:border-amber-500"
                  />
                  <textarea
                    name="Address"
                    value={
                      formData.Address === ""
                        ? ledgerValueUpdate.Address
                        : formData.Address
                    }
                    onChange={handleChange}
                    placeholder="Enter address"
                    className="focus:outline-none px-3 py-2 border border-slate-200 w-full rounded focus:border-1 focus:border-amber-500"
                  ></textarea>

                  <div className="flex justify-end mt-2">
                    <div className="flex gap-5">
                      <button
                        type="button"
                        className="ring px-2 py-1 cursor-pointer rounded shadow-md hover:bg-slate-500 hover:text-white  hover:ring-slate-100  ring-slate-400"
                        onClick={() => setIsUpdateLedger(false)}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="ring px-4 py-1 cursor-pointer rounded shadow-md hover:bg-orange-400 focus:outline-none hover:text-white  ring-slate-400 hover:ring-slate-100"
                      >
                        {loading
                          ? "Update..."
                          : formData.Gender === ""
                          ? ledgerValueUpdate.Gender
                          : formData.Gender}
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
