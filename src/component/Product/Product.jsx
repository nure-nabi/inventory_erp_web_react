import { useEffect, useState } from "react";
import { BiFile, BiRefresh } from "react-icons/bi";
import { apiRequest } from "../../ApiHelper/apiCall";
import toast from "react-hot-toast";

export const Product = () => {
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [ledger, setLedger] = useState([]);
  const [save, setSave] = useState(false);
  const [formData, setFormData] = useState({
    ProductDesc: "",
    ProductShortName: "",
    ProductGrpId: "",
    ProductSubGrpId: "",
    BuyRate: "",
    SalesRate: "",
    GodownId: "",
    Status: "",
    EnterBy: "",
    EnterDate: "",
    Gadget: "",
    PImage: "",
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

  const fetchCategory = async () => {
    const response = await apiRequest("/getCategory", false);
    if (response.success) {
      const category = response.category.map((cat) => ({
        CategoryId: cat.CategoryId,
        CategoryDesc: cat.CategoryDesc,
        Status: cat.Status,
        EnterDate: cat.EnterDate,
        CategoryImg: cat.CategoryImg,
      }));
      setCategory(category);

      console.log(category.length.toString());
    }
  };
  const fetchSubCategory = async () => {
    const response = await apiRequest("/getSubCategory", false);
    if (response.success) {
      const subCategory = response.subcategory.map((subcat) => ({
        ProductSubGrpId: subcat.ProductSubGrpId,
        ProductSubGrpDesc: subcat.ProductSubGrpDesc,
        Status: subcat.Status,
        EnterDate: subcat.EnterDate,
      }));
      setSubCategory(subCategory);

      console.log(subCategory.length.toString());
    }
  };

  const fetchLedger = async () => {
    const response = await apiRequest("/getLedger", false);
    if (response.success) {
      const ledger = response.data.map((led) => ({
        LedgerId: led.LedgerId,
        GlDesc: led.GlDesc,
        GlCategory: led.GlCategory,
        Status: led.Status,
        EnterDate: led.EnterDate,
      }));
      setLedger(ledger);

      console.log(ledger.length.toString());
    }
  };

  useEffect(() => {
    fetchCategory();
  }, []);
  useEffect(() => {
    fetchSubCategory();
  }, []);
  useEffect(() => {
    fetchLedger();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.ProductDesc) {
      alert(`Please fill in all fields.`);
      return;
    }
    setSave(true);
    try {
      const response = await apiRequest("/saveProduct", false, {
        method: "POST",
        body: JSON.stringify({
          ProductDesc: formData.ProductDesc,
          ProductShortName: formData.ProductDesc,
          ProductGrpId: formData.ProductGrpId,
          ProductSubGrpId: formData.ProductSubGrpId,
          BuyRate: formData.BuyRate,
          SalesRate: formData.SalesRate,
          Gadget: "PC",
          PImage: "no",
          Status: "1",
          EnterBy: "nure",
          EnterDate: getCurrentDate(),
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.success) {
        setSave(false);
        setFormData({
          ProductDesc: "",
          ProductShortName: "",
          ProductGrpId: "",
          ProductSubGrpId: "",
          BuyRate: "",
          SalesRate: "",
          GodownId: "",
          Status: "",
          EnterBy: "",
          EnterDate: "",
          Gadget: "",
          PImage: "",
        });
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

  return (
    <>
      <div className="flex flex-col bg-slate-100 shadow-2xl  py-2">
        <h1 className="text-start text-2xl px-5 py-2">Add Product</h1>
        <form className="flex flex-col" onSubmit={handleSubmit}>
          <div className="flex gap-1  border-t-1 border-slate-300 mt-7">
            <div className="flex flex-1  flex-col bg-slate-100 items-start justify-start px-5 py-2">
              <h2 className="text-2xl text-slate-400">Basic Information</h2>
              <div className="mt-5 bg-white flex w-full flex-col px-2 py-2 items-start space-y-2">
                <label htmlFor="product_name">
                  Product Name<span className="text-red-500 ml-1">*</span>
                </label>
                <input
                  name="ProductDesc"
                  value={formData.ProductDesc}
                  type="text"
                  placeholder=""
                  onChange={handleChange}
                  className="ring right-1 ring-slate-300 px-3 py-1.5 focus:outline-none rounded-sm w-full"
                />
                <div className="flex w-full flex-col items-start space-y-2">
                  {/* //Basic Information */}
                  <div className="flex w-full gap-5 ">
                    <div className="w-full flex flex-1 flex-col items-start space-y-2">
                      <label>
                        Category<span className="text-red-500 ml-1">*</span>
                      </label>
                      <div className="flex-1 ">
                        <select
                          name="ProductGrpId"
                          onChange={handleChange}
                          className=" border-1 border-slate-300 w-full py-1 rounded-sm px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
                        >
                          <option  value="">
                            Category
                          </option>
                          {category.map((cat, index) => (
                            <option key={index} value={cat.CategoryId}>
                              {cat.CategoryDesc}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    {/* //appearance-none */}
                    <div className="w-full flex flex-1 flex-col items-start space-y-2">
                      <label>Sub Category*</label>
                      <div className="flex-1">
                        <select
                          name="ProductSubGrpId"
                          onChange={handleChange}
                          className=" border-1 border-slate-300 w-full py-1 rounded-sm px-3  focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
                        >
                          <option  value="">
                            Sub Category
                          </option>
                          {subCategory.map((subcat, index) => (
                            <option key={index} value={subcat.ProductSubGrpId}>
                              {subcat.ProductSubGrpDesc}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Ledger */}
                <div className="flex w-full">
                  <div className="w-full flex flex-1 flex-col items-start space-y-2">
                    <label>
                      Godown<span className="text-red-500 ml-1">*</span>
                    </label>
                    <div className="flex w-full">
                      <select
                        name="GodownId"
                        onChange={handleChange}
                        className=" border-1 border-slate-300 w-full py-1 rounded-sm px-1"
                      >
                        <option disabled select value="">
                          Select godown
                        </option>
                        {ledger.map((led, index) => (
                          <option key={led.LedgerId} value={led.LedgerId}>
                            {led.GlDesc}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
                <div>sdfsdf</div>
                {/* image */}
                <div className="flex-1 mt-3">
                  <input
                    type="file"
                    className="block w-full text-sm text-gray-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-full file:border-0
                file:text-sm file:font-semibold
                file:bg-violet-50 file:text-violet-700
                hover:file:bg-violet-100
                focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
                  />
                </div>
              </div>
            </div>
            {/* //price Inventory */}
            <div className="flex flex-1 flex-col  bg-slate-100 items-start justify-start px-5 py-2">
              <h2 className="text-2xl text-slate-400">Price & Inventory</h2>
              <div className="flex w-full flex-col bg-white mt-5">
                <div className="flex flex-1">
                  <div className=" bg-white shadow-2xl flex w-full flex-col px-2 py-2 items-start space-y-2">
                    <label>Actual Price*</label>
                    <div className="flex">
                      <span className="border-t-1 border-b-1 border-l-1 border-slate-200 rounded-bl-sm rounded-tl-sm bg-slate-100 px-2 py-1.5">
                        Rs.
                      </span>
                      <input
                        name="BuyRate"
                        value={formData.BuyRate}
                        onChange={handleChange}
                        type="number"
                        placeholder=""
                        className="border-t-1 border-b-1 border-r-1 border-slate-200 px-3 py-1.5 focus:outline-none rounded-br-sm rounded-tr-sm w-full"
                      />
                    </div>
                  </div>

                  <div className=" bg-white flex w-full flex-col px-2 py-2 items-start space-y-2">
                    <label>
                      Selling Price<span className="text-red-500 ml-1">*</span>
                    </label>
                    <div className="flex">
                      <span className="border-t-1 border-b-1 border-l-1 border-slate-200 rounded-bl-sm rounded-tl-sm bg-slate-100 px-2 py-1.5">
                        Rs.
                      </span>
                      <input
                        name="SalesRate"
                        value={formData.SalesRate}
                        onChange={handleChange}
                        placeholder=""
                        className="border-t-1 border-b-1 border-r-1 border-slate-200 px-3 py-1.5 focus:outline-none rounded-br-sm rounded-tr-sm w-full"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex flex-1">
                  <div className=" bg-white flex w-full flex-col px-2 py-2 items-start space-y-2">
                    <label>
                      Quantity<span className="text-red-500 ml-1">*</span>
                    </label>
                    <div className="flex">
                      <span className="border-t-1 border-b-1 border-l-1 border-slate-200 rounded-bl-sm rounded-tl-sm bg-slate-100 px-2 py-1.5">
                        Rs.
                      </span>
                      <input
                        name="SalesRate"
                        value={formData.SalesRate}
                        onChange={handleChange}
                        type="number"
                        placeholder=""
                        className="border-t-1 border-b-1 border-r-1 border-slate-200 px-3 py-1.5 focus:outline-none rounded-br-sm rounded-tr-sm w-full"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <div className="mt-5 flex justify-center gap-3">
              <button
                type="submit"
                className="ring-full ring-amber-300 bg-blue-400 px-15 py-2 rounded text-white hover:bg-blue-500 hover:text-white cursor-pointer"
              >
                <span className="flex gap-2 items-center justify-center text-1xl">
                  <BiFile></BiFile>Save Product
                </span>
              </button>
              <button className="ring  ring-slate-500 px-10 py-2 rounded text-slate-500 hover:bg-slate-600 hover:text-white cursor-pointer">
                <span className="flex gap-2 items-center justify-center text-1xl">
                  <BiRefresh></BiRefresh>Reset
                </span>
              </button>
            </div>
            <h2 className={`${save ? "text-green-600" : ""} `}>
              {save ? "Save product successfully" : ""}
            </h2>
          </div>
        </form>
      </div>
    </>
  );
};
