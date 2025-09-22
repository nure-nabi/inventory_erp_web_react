import { useEffect, useState } from "react";
import { apiRequest } from "../../ApiHelper/apiCall";
import { MdDeleteForever } from "react-icons/md";
import { BiEditAlt } from "react-icons/bi";
import { Paginate } from "../../utils/Paginate";
import { Pagination } from "../../utils/Pagination";

export const ProductList = () => {
  const [product, setProduct] = useState([]);
  const fetchProduct = async () => {
    const response = await apiRequest("/getProduct", false);
    if (response.success) {
      const product = response.data.map((pro) => ({
        ProductId: pro.ProductId,
        ProductDesc: pro.ProductDesc,
        Status: pro.Status,
        EnterDate: pro.EnterDate,
      }));
      setProduct(product);

      console.log(product.length.toString());
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };
   const paginatePost = Paginate(product, currentPage,pageSize)
  return (
    <>
    <div className="relative items-start justify-center">
      <div className="border border-slate-200 rounded-lg overflow-hidden shadow-sm h-screen w-full ">
        <div className="p-1">
          <div className="flex items-start justify-start bg px-2 py-1 gap-2">
            <input
              type="button"
              value="Add New"
              onClick={() => {
                // setIsShowDialog(!isShowDialog);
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
          <h1 className="py-2 font-semibold text-2xl">Product</h1>
          <div className="justify-end items-end rounded-lg space-y-3">
            <table className="w-full bg-white border border-gray-200 rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-gray-100">
                <th className="w-[50px] py-2 px-4 border-b border-gray-200 text-left">
                  S.N
                </th>
                <th className="w-[100px] py-2 px-4 border-b border-gray-200 text-left">
                  Action
                </th>
                <th className="w-[500px] py-2 px-4 border-b border-gray-200 text-left">
                  Product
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
              {paginatePost.map((pro, index) => (
                <tr key={pro.ProductId} className="group hover:bg-red-200">
                  <td>{index + 1}</td>
                  <td className="w-[100px] py-2 px-4 border-b border-gray-200">
                    <div className=" flex w-10 mr-4 text-amber-600 opacity-100 group-hover:opacity-100 transition-opacity">
                      <MdDeleteForever
                        //  onClick={() => handleDeleteSubmit(unit.UnitId)}
                        className="text-xl cursor-pointer hover:text-amber-800"
                      />
                      <BiEditAlt
                        // onClick={() => handleEditClick(unit)}
                        className="text-xl cursor-pointer hover:text-amber-800"
                      />
                    </div>
                  </td>
                  <td className="w-[500px] py-2 px-4 border-b min-w-[120px] border-gray-200">
                    <div className="">
                      <p className="font-medium text-slate-800 text-start">
                        {pro.ProductDesc}
                      </p>
                    </div>
                  </td>
                  <td className="py-2 px-4 border-b border-gray-200">
                    <div className="w-24 mr-4">
                      <button
                        type="button"
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-1 focus:ring-offset-2 focus:ring-emerald-400 ${
                          pro.Status === 1 ? "bg-emerald-900" : "bg-gray-200"
                        }`}
                        //  onClick={() => handleUpdateStatusSubmit(unit)}
                      >
                        <span
                          className={`inline-block h-4 w-4  transform rounded-full bg-white transition-transform ${
                            pro.Status === 1 ? "translate-x-6" : "translate-x-1"
                          }`}
                        />
                      </button>
                    </div>
                  </td>
                  <td className="text-center py-2 px-4 border-b border-gray-200">
                    {pro.EnterDate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        
          <Pagination
            items={product.length}
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={handlePageChange}
          />
          </div>
        </div>
      </div>
      </div>
    </>
  );
};
