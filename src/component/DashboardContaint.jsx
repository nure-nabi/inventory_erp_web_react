import { useEffect, useState } from "react";
import { BiSolidCategory } from "react-icons/bi";
import { CgProductHunt } from "react-icons/cg";
import { FaBox, FaProductHunt } from "react-icons/fa";
import { IoIosCart, IoIosPeople } from "react-icons/io";
import { RiCustomerService2Fill } from "react-icons/ri";
import { apiRequest } from "../ApiHelper/apiCall";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LabelList, LineChart, Line, PieChart, Pie, Legend, Cell } from 'recharts';

export const DashboardContaint = () => {
  const [ledgerCustomer, setLedgerCustmer] = useState([]);
  const [ledgerVendor, setLedgerVendor] = useState([]);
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
  return (
    <>
      <div className="flex flex-col h-screen w-full px-5">
        <div className="font-medium text-2xl px-2 py-1 text-start">
          Dashboard
        </div>

        <div className="flex-3 flex-row">
          <div className="flex">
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
            {/* custome top and vendor */}
            <div className="grid grid-cols-2 w-full mt-2 gap-2">
              <div className="flex flex-col">
                <h2 className="text-start text-md font-semibold mb-1 text-blue-500">
                  Top ten customer
                </h2>
                <table>
                  <thead className="bg-black text-sm text-white px-2">
                    <tr>
                      <th className="text-start  px-1">Name</th>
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
                          className={`  ${
                            index % 2 === 0 ? "bg-gray-200" : "bg-gray-50"
                          }`}
                        >
                          <td className="text-start  px-1">
                            {led.ledger_name}
                          </td>
                          <td className="text-start">{led.ledger_category}</td>
                          <td className="text-end  px-1">{led.total_amount}</td>
                        </tr>
                      );
                    })}
                    <tr className="bg-slate-400">
                      <td className="text-start px-1">Total</td>
                      <td></td>
                      <td className="text-end px-1">{totalAmtCus}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="flex flex-col">
                <h2 className="text-start text-md font-semibold mb-1 text-blue-500">
                  Top ten Vendor
                </h2>
                <table>
                  <thead className="bg-black text-sm text-white px-2">
                    <tr>
                      <th className="text-start  px-1">Name</th>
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
                          className={`  ${
                            index % 2 === 0 ? "bg-gray-200" : "bg-gray-50"
                          }`}
                        >
                          <td className="text-start  px-1">
                            {led.ledger_name}
                          </td>
                          <td className="text-start">{led.ledger_category}</td>
                          <td className="text-end  px-1">{led.total_amount}</td>
                        </tr>
                      );
                    })}
                    <tr className="bg-slate-400">
                      <td className="text-start px-1">Total</td>
                      <td></td>
                      <td className="text-end px-1">{totalAmtVen}</td>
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
    <div className="w-full h-[400px] bg-white p-4 rounded shadow">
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