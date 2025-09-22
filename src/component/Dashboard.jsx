import { useEffect, useState } from "react";
import { CgSearch } from "react-icons/cg";

import {
  IoIosArrowDropupCircle,
  IoIosArrowUp,
  IoIosNotifications,
  IoIosPeople,
  IoIosPerson,
} from "react-icons/io";
import { ShowCategory } from "../Category/ShowCategory";
import { SaveCategory } from "../Category/SaveCategory";
import { Link, Route, Router, Routes } from "react-router-dom";
import Header from "./Header";
import { DashboardContaint } from "./DashboardContaint";
import { FaProductHunt } from "react-icons/fa";
import { ShowSubCategory } from "../Category/ShowSubCategory";
import { GeneralLedgerList } from "./GeneralLedger/GeneralLedgerList";
import { Unit } from "./Unit/Unit";
import { Godown } from "./Godown/Godown";
import { Product } from "./Product/Product";
import { ProductList } from "./Product/ProductList";
import { PurchaseProduct } from "./Product/Purchase/PurchaseProduct";
import { PurchaseOrder } from "./Product/Purchase/PurchaseOrder";
import { PurchaseInvoiceReport } from "../Report/Purchase/PurchaseInvoice";
import { MdReport } from "react-icons/md";
import { BiCategory, BiSolidCategory, BiSolidPurchaseTag } from "react-icons/bi";
import { SalesInvoice } from "./Product/Sales/SalesInvoice";

export const Dashboard = () => {
  const [isOpen, setisOpen] = useState(false);
  const [isSubOpen, setSubisOpen] = useState(false);
  const [isClick, setClick] = useState(0);
  const [isSubClick, setSubClick] = useState(0);
  const [hasUserClicked, setHasUserClicked] = useState(false);

  const clickButtonHandle = (e) => {
  setHasUserClicked(true); // ✅ Mark that user clicked

  // if (e === 7) {
  //   setClick(0);
  //   setSubClick(e);
  //   setSubisOpen((prev) => !prev);
 // } else {
    setClick(e);
    setisOpen((prev) => !prev);
 // }
};

useEffect(() => {
  if (hasUserClicked) {

    if(isClick === "6"){

    }
      
    alert("isClick changed to: " + isClick);
    setHasUserClicked(false); // Reset flag
  }
}, [isClick, hasUserClicked]);
  const clickSubButtonHandle = (e) => {
     
  };


  return (
    <div className="h-screen w-full flex bg-slate-100 gap-2">
      {/* nave */}
      <div className="w-[20%] flex flex-col bg-white p-5">
        <Link to="/dashboarContaint">
          <div className="bg-white flex rounded-sm gap-2 items-center border border-slate-300 cursor-pointer hover:bg-slate-200 transition duration-1000 ">
            <div className="p-1 ">
              <img
                src="https://i01.appmifile.com/webfile/globalimg/products/m/redmi-note-9/s1phoneend.png"
                width="40px"
                height="15px"
                alt=""
                className=""
              />
            </div>
            <div className="">
              <h3 className="text-2xl text-blue-300">Dashboard</h3>
            </div>
          </div>
        </Link>
        <div className="flex flex-col mt-10 gap-2">
          {/* categories */}
          <div
            className="flex flex-col transition duration-1000"
            onClick={() => {
              clickButtonHandle(1);
            }}
          >
            <div className="flex justify-between w-full items-center hover:bg-gray-100 hover:text-blue-500 p-2 text-slate-600 rounded-sm">
              <div className="flex gap-2 items-center">
                <BiSolidCategory />
                <p>Categories</p>
              </div>
              <IoIosArrowUp
                className={`transform ${
                  isClick === 1 && isOpen ? "rotate-180" : "rotate-0"
                } transition-transform duration-300`}
              />
            </div>
            {isClick === 1 && isOpen ? (
              <div className="flex px-4">
                <ul className="p-5 list-disc text-start px-2 ml-3 text-slate-600">
                  <li className="hover:text-blue-500 cursor-pointer px-1 py-1">
                    <Link to="/ShowCategory">Add Category</Link>
                  </li>
                  <li className="hover:text-blue-500 cursor-pointer px-1 py-1">
                    <Link to="/showSubCategory">Add Subcategory</Link>
                  </li>

                  <li className="hover:text-blue-500 cursor-pointer px-1 py-1">
                    <Link to="/showUnit">Add Unit</Link>
                  </li>

                  <li className="hover:text-blue-500 cursor-pointer px-1 py-1">
                    <Link to="/showGodown">Add Godown</Link>
                  </li>
                </ul>
              </div>
            ) : (
              ""
            )}
          </div>
          {/* end Categories */}

          {/* product */}
          <div
            className="flex flex-col transition duration-1000"
            onClick={() => {
              clickButtonHandle(2);
            }}
          >
            <div className="flex justify-between w-full items-center hover:bg-gray-100 hover:text-blue-500 p-2 text-slate-600 rounded-sm">
              <div className="flex gap-2 items-center">
                <FaProductHunt />
                <p className="">Product</p>
              </div>
              <IoIosArrowUp
                className={`transform ${
                  isClick === 2 && isOpen ? "rotate-180" : "rotate-0"
                } transition-transform duration-300`}
              />
            </div>
            {isClick === 2 && isOpen ? (
              <div className="flex px-4">
                <ul className="p-5 list-disc text-start px-2 ml-3 text-slate-600">
                  <li className="hover:text-blue-500 cursor-pointer px-1 py-1">
                    <Link to="/showProduct">Add Product</Link>
                  </li>
                  <li className="hover:text-blue-500 cursor-pointer px-1 py-1">
                    <Link to="/productList">Product List</Link>
                  </li>
                </ul>
              </div>
            ) : (
              ""
            )}
          </div>
          {/* ledger/customer */}
          <div
            className="flex flex-col transition duration-1000"
            onClick={() => {
              clickButtonHandle(3);
            }}
          >
            <div className="flex justify-between w-full items-center hover:bg-gray-100 hover:text-blue-500 p-2 text-slate-600 rounded-sm">
              <div className="flex gap-2 items-center">
                <IoIosPeople />
                <p className="">Ledger</p>
              </div>
              <IoIosArrowUp
                className={`transform ${
                  isClick === 3 && isOpen ? "rotate-180" : "rotate-0"
                } transition-transform duration-300`}
              />
            </div>
            {isClick === 3 && isOpen ? (
              <div className="flex px-4">
                <ul className="p-5 list-disc text-start px-2 ml-3 text-slate-600">
                  <li className="hover:text-blue-500 cursor-pointer px-1 py-1">
                    <Link to="/addLedger">Add Ledger</Link>
                  </li>
                  <li className="hover:text-blue-500 cursor-pointer px-1 py-1">
                    <Link to="/ledgerlist">Ledger List</Link>
                  </li>
                </ul>
              </div>
            ) : (
              ""
            )}
          </div>
          {/*Purchase product*/}
           <div
            className="flex flex-col transition duration-1000"
            onClick={() => {
              clickButtonHandle(4);
            }}
          >
            <div className="flex justify-between w-full items-center hover:bg-gray-100 hover:text-blue-500 p-2 text-slate-600 rounded-sm">
              <div className="flex gap-2 items-center">
                <BiSolidPurchaseTag />
                <p className="">Purchase</p>
              </div>
              <IoIosArrowUp
                className={`transform ${
                  isClick === 4 && isOpen ? "rotate-180" : "rotate-0"
                } transition-transform duration-300`}
              />
            </div>
            {isClick === 4 && isOpen ? (
              <div className="flex px-4">
                <ul className="p-5 list-disc text-start px-2 ml-3 text-slate-600">
                  <li className="hover:text-blue-500 cursor-pointer px-1 py-1">
                    <Link to="/purchaseProduct">Purchase Invoice</Link>
                  </li>
                  <li className="hover:text-blue-500 cursor-pointer px-1 py-1">
                    <Link to="/purchaseOrder">Purchase Order</Link>
                  </li>
                  <li className="hover:text-blue-500 cursor-pointer px-1 py-1">
                    <Link to="/ledgerlist">Purchase List</Link>
                  </li>
                </ul>
              </div>
            ) : (
              ""
            )}
           
          </div>
           {/*Sales product*/}
           <div
            className="flex flex-col transition duration-1000"
            onClick={() => {
              alert(hasUserClicked)
              clickButtonHandle(5);
            }}
          >
            <div className="flex justify-between w-full items-center hover:bg-gray-100 hover:text-blue-500 p-2 text-slate-600 rounded-sm">
              <div className="flex gap-2 items-center">
                <BiSolidPurchaseTag />
                <p className="">Sales</p>
              </div>
              <IoIosArrowUp
                className={`transform ${
                  isClick === 5 && isOpen ? "rotate-180" : "rotate-0"
                } transition-transform duration-300`}
              />
            </div>
            {isClick === 5 && isOpen ? (
              <div className="flex px-4">
                <ul className="p-5 list-disc text-start px-2 ml-3 text-slate-600">
                  <li className="hover:text-blue-500 cursor-pointer px-1 py-1">
                    <Link to="/salesInvoice">Sales Invoice</Link>
                  </li>
                  <li className="hover:text-blue-500 cursor-pointer px-1 py-1">
                    <Link to="/purchaseOrders">Sales Order</Link>
                  </li>
                  
                </ul>
              </div>
            ) : (
              ""
            )}
           
          </div>
          {/* Report*/}
           <div
            className="flex flex-col transition duration-1000"
            onClick={() => {
              clickButtonHandle(6);
            }}
          >
            <div className="flex justify-between w-full items-center hover:bg-gray-100 hover:text-blue-500 p-2 text-slate-600 rounded-sm">
              <div className="flex gap-2 items-center">
                <MdReport />
                <p className="">Purchase Report</p>
              </div>
              <IoIosArrowUp
                className={`transform ${
                  isClick === 6 && isOpen ? "rotate-180" : "rotate-0"
                } transition-transform duration-300`}
              />
            </div>
            {isClick === 6 && isOpen ? (
            //   <div 
            //   onClick={()=>{
            //     clickButtonHandle(7)}}
            //   className="flex flex-col space-y-2 px-3">
            //   <div className="flex  w-full items-center   text-slate-600 rounded-sm hover:bg-gray-100 ">
            //   <div className="flex  gap-2 items-center px-4 text-sm hover:text-blue-500">
            //     <p className="">Purchase Invoice</p>
            //   </div>
            //   <IoIosArrowUp
            //     className={`transform ${
            //       isSubClick === 7 && isSubOpen ? "rotate-180" : "rotate-0"
            //     } transition-transform duration-400`}
            //   />
            // </div>
            // {isSubClick === 7 && isSubOpen ?
            //  <div className="flex px-4">
            //     <ul className="p-1 list-disc text-start px-1 w-full text-slate-600">
            //       <li className="hover:text-blue-500 cursor-pointer px-1 py-1">
            //         <Link to="/purchaseInvoiceReport">Purchase Invoice</Link>
            //       </li>
            //       <li className="hover:text-blue-500 cursor-pointer px-1 py-1">
            //         <Link to="/purchaseOrdergg">Purchase Order</Link>
            //       </li>
            //     </ul>
            //   </div>:""
            // }
            // <div className="flex  w-full items-center   text-slate-600 rounded-sm hover:bg-gray-100 ">
            //   <div className="flex  gap-2 items-center px-4 text-sm hover:text-blue-500">
            //     <p className="">Sales Invoice</p>
            //   </div>
            //   <IoIosArrowUp
            //     className={`transform ${
            //       isClick === 6 && isOpen ? "rotate-180" : "rotate-0"
            //     } transition-transform duration-400`}
            //   />
            // </div>
            //   </div>
             
              <div className="flex px-4">
                <ul className="p-5 list-disc text-start px-2 ml-3 text-slate-600">
                  <li className="hover:text-blue-500 cursor-pointer px-1 py-1">
                    <Link to="/purchaseInvoiceReport">Purchase Invoice</Link>
                  </li>
                  <li className="hover:text-blue-500 cursor-pointer px-1 py-1">
                    <Link to="/purchaseOrdergg">Purchase Order</Link>
                  </li>
                </ul>
              </div>
            ) : (
              ""
            )}
          </div>
        </div>
      </div>
      {/* contenct   */}
      <div className="w-[80%] h-screen bg-blue-100">
        <Header />
        <div className="P-5">
          <Routes>
            <Route path="/dashboarContaint" element={<DashboardContaint />} />
            <Route
              path="/ShowCategory"
              element={<ShowCategory value="Category" />}
            />
            <Route
              path="/showSubCategory"
              element={<ShowSubCategory value="SubCategory" />}
            />
            <Route path="/SaveCategory" element={<SaveCategory />} />
            <Route path="/addLedger" element={<GeneralLedgerList />} />
            <Route path="/ledgerlist" element={<GeneralLedgerList />} />
            <Route path="/showUnit" element={<Unit />} />
            <Route path="/showGodown" element={<Godown />} />
            <Route path="/showProduct" element={<Product />} />
            <Route path="/productList" element={<ProductList />} />
            <Route path="/purchaseProduct" element={<PurchaseProduct />} />
            <Route path="/purchaseOrder" element={<PurchaseOrder />} />
            <Route path="/purchaseInvoiceReport" element={<PurchaseInvoiceReport value={isOpen} />} />
            <Route path="/salesInvoice" element={<SalesInvoice value={isClick} />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};
