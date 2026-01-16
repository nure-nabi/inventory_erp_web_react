import { useEffect, useState } from "react";
import { BiSolidCategory } from "react-icons/bi";
import { CgProductHunt } from "react-icons/cg";
import { FaBox, FaProductHunt } from "react-icons/fa";
import { IoIosCart, IoIosPeople } from "react-icons/io";
import { RiCustomerService2Fill } from "react-icons/ri";
import { apiRequest } from "../ApiHelper/apiCall";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LabelList, LineChart, Line, PieChart, Pie, Legend, Cell } from 'recharts';
import { MdClear } from "react-icons/md";

export const DashboardContaint = () => {
  const [ledgerCustomer, setLedgerCustmer] = useState([]);
  const [ledgerVendor, setLedgerVendor] = useState([]);
   const [sales, setSales] = useState([]);
   const [salesToday, setSalesToday] = useState([]);
   const [todaySaleDialog,setTodaySaleDialog] = useState(false)
  const [ledgerId, setLedgerId] = useState({
    LedgerId: "",
    LedgerName: "",
  });
  let totalAmtCus = 0;
  let totalAmtVen = 0;
  const fetchLedgerCustomer = async () => {
    const response = await apiRequest("/ledgerCustomerDetails", false);
    if (response.success) {
      const ledger = response.data.map((led) => ({
        ledger_id: led.ledger_id,
        ledger_name: led.ledger_name,
        total_amount: led.total_amount,
        ledger_category: led.ledger_category,
      }));

      setLedgerCustmer(ledger);
      console.log(ledger.length.toString());
    }
  };
//getSalesMaster
  const fetchSalesMaster = async () => {
    const response = await apiRequest("/getSalesInvoiceMasterLimit10", false);
    if (response.success) {
      const product = response.data.map((info) => ({
        VoucherNo: info.VoucherNo,
        EnterDate: info.EnterDate,
        PartyName: info.PartyName,
        BasicAmount: info.BasicAmount,
        NetAmount:info.NetAmount,
        PaymentType: info.PaymentType,
        EnterBy: info.EnterBy,
        EnterBy: info.EnterBy,
        
      }));
      setSales(product);
    }
  };
  //getSalesMaster
  const onhandleSalesToday = async (voucher) => {
    setTodaySaleDialog(true)
    const response = await apiRequest(`/getSalesInvoiceToday/${voucher}`, false);
    if (response.success) {
      const product = response.data.map((info) => ({
        VoucherNo: info.VoucherNo,
        EnterDate: info.EnterDate,
        Qty: info.Qty,
        BasicAmount: info.BasicAmount,
        NetAmount: info.NetAmount,
        ProductDesc: info.product.ProductDesc,
        EnterBy: info.EnterBy,
        
      }));
      setSalesToday(product);
    }
  };
 
  useEffect(()=>{
  fetchSalesMaster()
  },[])
  useEffect(() => {
    fetchLedgerCustomer();
  }, []);
   const fetchLedgerVendor = async () => {
    const response = await apiRequest("/ledgerVendorDetails", false);
    if (response.success) {
      const ledger = response.data.map((led) => ({
        ledger_id: led.ledger_id,
        ledger_name: led.ledger_name,
        total_amount: led.total_amount,
        ledger_category: led.ledger_category,
      }));
      setLedgerVendor(ledger);
      console.log(ledger.length.toString());
    }
  };

  useEffect(() => {
    fetchLedgerVendor();
  }, []);
  let totalAmount = 0;
  let salesTodayTotal = 0;
  let qtyTotal = 0;
  return (
    <>
      <div className="flex flex-col h-screen w-full px-5  bg-blue-100">
        <div className="font-medium text-2xl px-2 py-1 text-start ">
          Dashboard
        </div>

        <div className="flex gap-2  bg-blue-100">
          <div className="flex-3">
          <div className=" flex-col">
            <div className="grid grid-cols-3 gap-3 w-full">
              <div className="bg-white flex flex-col rounded-sm px-3 py-3 items-start justify-start">
                <p className="text-start text-xl font-semibold mb-2 text-slate-500">
                  Categories
                </p>
                <div className="flex items-center justify-center">
                  <div className="rounded-full  p-2 bg-red-100 size-12 justify-center items-center">
                    <BiSolidCategory className="w-full h-full text-red-400" />
                  </div>
                  <h3 className="text-1xl text-slate-500 font-bold ml-1">
                    443
                  </h3>
                </div>
              </div>

              <div className="bg-white flex flex-col rounded-sm px-3 py-3 items-start justify-start">
                <p className="text-start text-xl font-semibold mb-2 text-slate-500">
                  Product
                </p>
                <div className="flex items-center justify-center">
                  <div className="rounded-full  p-2 bg-red-100 size-12 justify-center items-center">
                    <FaProductHunt className="w-full h-full text-red-400" />
                  </div>
                  <h3 className="text-1xl text-slate-500 font-bold ml-1">
                    543
                  </h3>
                </div>
              </div>

              <div className="bg-white flex flex-col rounded-sm px-3 py-3 items-start justify-start">
                <p className="text-start text-xl font-semibold mb-2 text-slate-500">
                  Customer
                </p>
                <div className="flex items-center justify-center">
                  <div className="rounded-full  p-2 bg-red-100 size-12 justify-center items-center">
                    <IoIosPeople className="w-full h-full text-red-400" />
                  </div>
                  <h3 className="text-1xl text-slate-500 font-bold ml-1">
                    786
                  </h3>
                </div>
              </div>
            </div>
            {/* today sales */}
             <div className="flex flex-col mt-2 bg-slate-100">
              <h2 className="text-2xl font-semibold py-1 text-blue-500 text-start">Today Sales</h2>
              <table className="w-full">
                <thead className="bg-green-800 text-sm text-white px-2">
                  <tr className="py-2">
                    <th className="w-[50px] py-2 ">Sn</th>
                    <th className="w-[100px] text-start ">Voucher No</th>
                    <th className="w-[200px] text-start">PartyName</th>
                    <th className="w-[180px] text-start">Date</th>
                    <th className="w-[50px] text-end">PaymentType</th>
                    <th className="w-[100px] text-end px-1">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    sales.map((info,index)=>{
                      totalAmount += parseFloat(info.NetAmount)
                     return (
                       <tr
                       onClick={()=>onhandleSalesToday(info.VoucherNo)}
                        key={index} className={`hover:bg-slate-400 text-sm hover:text-white hover:cursor-pointer ${index % 2 === 0?"bg-slate-200" : "bg-slate-300"}`}>
                        <td className="py-1 ">{index+1}</td>
                        <td className="w-[100px] text-start">{info.VoucherNo}</td>
                        <td className="w-[100px] text-start">{info.PartyName}</td>
                        <td className="w-[100px] text-start">{info.EnterDate}</td>
                        <td className="w-[100px] text-end">{info.PaymentType}</td>
                        <td className="w-[100px] text-end px-1">{info.NetAmount}</td>
                      </tr>
                     )
                    })}
                    <tr className="bg-white text-sm">
                      <td className="text-end text-sm text-orange-400 font-bold py-1 px-1">Total</td>
                      <td></td>
                      <td></td>
                      <td></td>
                      <td></td>
                      <td className="text-end text-sm font-bold px-1  text-orange-400">{totalAmount}</td>
                    </tr>
                </tbody>
              </table>
             </div>
             {/* end today sales */}
            {/* custome top and vendor */}
            <div className="grid grid-cols-2 w-full mt-2 gap-2 mb-2">
              <div className="flex flex-col">
                <div className="flex justify-between items-center">
                  <h2 className="text-start text-2xl font-semibold mb-1 text-blue-500">
                  Top Ten Customer
                </h2>
                <h2 className="text-start text-sm font-semibold mb-1 text-blue-500 hover:cursor-pointer hover:bg-gray-100 hover:text-black hover:px-5 transition-colors duration-200">
                  Show All
                </h2>
                </div>
                <table>
                  <thead className="bg-green-800 text-sm text-white px-2">
                    <tr>
                      <th className="text-start  px-1 py-2 ">Name</th>
                      <th className="text-start">Category</th>
                      <th className="text-end  px-1">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ledgerCustomer.map((led, index) => {
                      
                      totalAmtCus += parseFloat(led.total_amount)
                      return (
                        <tr
                          key={index}
                          className={` hover:bg-slate-400 hover:text-white text-sm ${
                            index % 2 === 0 ? "bg-gray-200" : "bg-gray-50"
                          }`}
                        >
                          <td className="text-start  px-1 py-1 ">
                            {led.ledger_name}
                          </td>
                          <td className="text-start">{led.ledger_category}</td>
                          <td className="text-end  px-1">{led.total_amount}</td>
                        </tr>
                      );
                    })}
                    <tr className="bg-white text-sm">
                      <td className="text-start text-orange-400 px-1 py-1 font-bold ">Total</td>
                      <td></td>
                      <td className="text-end px-1 font-bold text-orange-400">{totalAmtCus}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="flex flex-col">
                <div className="flex justify-between items-center">
                  <h2 className="text-start text-2xl font-semibold mb-1 text-blue-500">
                  Top Ten Vendor
                </h2>
                <h2 className="text-start text-sm font-semibold mb-1 text-blue-500 hover:cursor-pointer hover:bg-gray-100 hover:text-black hover:px-5 transition-colors duration-200">
                  Show All
                </h2>
                </div>
                <table>
                  <thead className="bg-green-800 text-sm text-white px-2">
                    <tr className="text-sm">
                      <th className="text-start  px-1 py-2 ">Name</th>
                      <th className="text-start">Category</th>
                      <th className="text-end  px-1">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ledgerVendor.map((led, index) => {
                      
                      totalAmtVen += parseFloat(led.total_amount)
                      return (
                        <tr
                          key={index}
                          className={` hover:bg-slate-400 text-sm hover:text-white hover:cursor-pointer ${
                            index % 2 === 0 ? "bg-gray-200" : "bg-gray-50"
                          }`}
                        >
                          <td className="text-start  px-1 py-1 ">
                            {led.ledger_name}
                          </td>
                          <td className="text-start">{led.ledger_category}</td>
                          <td className="text-end  px-1">{led.total_amount}</td>
                        </tr>
                      );
                    })}
                    <tr className="bg-white text-sm">
                      <td className="text-start px-1 py-1 font-bold text-orange-400">Total</td>
                      <td></td>
                      <td className="text-end px-1 font-bold text-orange-400">{totalAmtVen}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            {/* chart */}
            <TopCustomersChart data={ledgerCustomer} title={"Top 10 Customers"}/>
          {/* chart */}
             <TopCustomersChart data={ledgerVendor} title={"Top 10 Vendor"}/>
          </div>
        </div>

        {/* orders */}
          <div className=" flex-1 bg-white rounded-sm p-2 shadow">
            <div className="flex flex-col bg-white rounded-sm items-start justify-start w-full">
              <div className="flex items-center justify-center gap-2 text-slate-500 font-semibold">
                <IoIosCart />
                <h3>Orders</h3>
              </div>

              <div className="flex flex-col text-slate-500 w-full">
                <p className="text-slate-700 font-semibold text-start">
                  #ORD-123455
                </p>
                <div className="flex justify-start items-center gap-2 text-slate-400 text-sm">
                  <FaBox /> <h3>1 Items</h3>
                </div>
                <div className="flex items-start justify-between">
                  <div className="flex justify-center items-center gap-2 text-slate-400 text-sm">
                    <FaBox /> <h3>nurenabi</h3>
                  </div>

                  <div>1000</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        
      </div>
      {/* Voucher */}
            {todaySaleDialog && (
              <div className="fixed inset-0 bg-transparent bg-opacity-50 flex items-center justify-center  z-50">
                <div className="bg-white rounded shadow-xl w-full max-w-md">
                  <div className="flex flex-col">
                    <div className="flex justify-between items-center px-2 py-0.5 bg-gradient-to-r from-green-800 text-white to-green-800 ">
                      <h2>Today Sales Report</h2>
                      <MdClear
                        onClick={() => {
                          setTodaySaleDialog(false);
                        }}
                        className="text-white cursor-pointer"
                      />
                    </div>
                    
                    <table className="  px-10">
                      <thead>
                        <tr className="bg-gray-100 text-left text-gray-800 px-2 py-5 font-bold text-sm">
                          <td className="w-[50px] text-center py-1 ">S.N</td>
                          <td className="w-[100px] text-start py-1 ">Voucher</td>
                          <td className="w-[200px] text-start py-1 ">Product</td>
                          <td className="w-[100px] text-start py-1 ">Date</td>
                          <td className="w-[50px] text-end py-1 ">Qty</td>
                          <td className="w-[150px] text-end py-1 px-1 ">Amount</td>

                        </tr>
                      </thead>
                      <tbody className="px-3">
                        {salesToday.map((product, index) => {
                          salesTodayTotal += parseFloat(product.NetAmount)
                          qtyTotal += parseFloat(product.Qty)
                          return (
                             <tr
                          key={index}
                            onClick={(e) => {
                             
                            }}
                            className="hover:bg-green-100 text-sm transition-colors cursor-pointer   text-left font-medium px-3 border border-b-1 border-slate-200"
                          >
                            <td className=" text-center">{index + 1}</td>
                            <td className=" text-start">
                              {product.VoucherNo}
                            </td>
                            <td className=" text-start">
                              {product.ProductDesc}
                            </td>
                            <td className=" text-start">
                              {product.EnterDate.substring(0,10)}
                            </td>
                            <td className="text-end">
                              {product.Qty}
                            </td>
                            <td className=" text-end px-1">
                              {product.NetAmount}
                            </td>
                          </tr>
                          )
                        })}
                        <tr className="border border-b-1 border-slate-200">
                          <td className="text-sm font-bold">Total</td>
                          <td></td>
                          <td></td>
                          <td></td>
                          <td className="text-sm font-bold text-end">{qtyTotal}</td>
                          <td className="text-sm font-bold text-end">{salesTodayTotal}</td>
                        </tr>
                      </tbody>
                    </table>
                    <div className="flex mb-1 mt-1 justify-end items-end px-5">
                      <button
                      className="bg-green-700 text-white py-1 rounded hover:bg-green-800 px-5 hover:cursor-pointer"
                      onClick={()=>setTodaySaleDialog(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
    </>
  );
};
const TopCustomersChart = ({ data,title }) => {
  
  return (
    <div className="w-full h-50 p-4 bg-white shadow rounded mb-2">
            <h2 className="text-xl font-semibold mb-4">{title}</h2>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
              className=""
                data={data}
                layout="vertical"
                margin={{ top: 20, right: 10, left: 10, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="ledger_name" type="category" />
                <Tooltip />
                <Bar dataKey="total_amount" fill="#EC4899">
                  <LabelList dataKey="total_amount" position="right" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            </div>
  );
};
const TopCustomersPieChart = ({ data }) => {
  const COLORS = [
  "#3B82F6", "#6366F1", "#EC4899", "#F59E0B", "#10B981",
  "#EF4444", "#8B5CF6", "#14B8A6", "#EAB308", "#F43F5E"
];
  return (
    <div className="w-full h-[400px] bg-white p-4 rounded shadow mt-2">
      <h2 className="text-lg font-semibold mb-4">Top 10 Customers (Pie Chart)</h2>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="total_amount"
            nameKey="ledger_name"
            cx="50%"
            cy="50%"
            innerRadius={60}  // 👈 adds the donut hole
            outerRadius={120}
            fill="#000000"
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};