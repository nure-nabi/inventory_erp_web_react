import { useEffect, useState } from "react";
import { apiRequest } from "../../ApiHelper/apiCall";
import { GrClear } from "react-icons/gr";
import dayjs from "dayjs";
import { MdClear } from "react-icons/md";

export const PurchaseInvoiceReport = ({value}) => {
  const [ledgerDialog,setLedgerDialog] = useState(false)
  const [productDialog,setProductDialog] = useState(false)
  const [categoryDialog,setCategoryDialog] = useState(false)
  const [subCategoryDialog,setSubCategoryDialog] = useState(false)
  const [products, setProducts] = useState([]);
  const [voucherGroups, setVoucherGroups] = useState([]);
   const [categories, setCategories] = useState([]);
   const [subcategories, setSubCategories] = useState([]);
  const [alertDialog, setAlertDialog] = useState(true);
  const [selectedOption, setSelectedOption] = useState("Date");
  const [selectedCheckBoxOption, setSelectedCheckBoxOption] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [product, setProduct] = useState([]);
  const [ledger, setLedger] = useState([]);
  const [ledgerId, setLedgerId] = useState();
  const [productId, setProductId] = useState();
  const [categoryId, setCategoryId] = useState();
  const [subCategoryId, setSubCategoryId] = useState();
  const [totalAmount, setTotalAmount] = useState(0);
  const [totalBaseAmount, settotalBaseAmount] = useState(0);
  const [totalQty, setTotalQty] = useState(0);
  const [selecteAccountPeriod, setSelectedAccountPeriod] =
    useState("Account Period");
  const [dateRange, setDateRange] = useState({
    from: "2025-04-01",
    to: "2026-03-31",
  });

  alert(value)
  //useEffect(()=>{
  //setDateRange({from:'2025-04-01',to:"2026-03-31"})
  //},[])
  const handleSelectChangeDate = (e) => {
    //alert(value)
    const value = e.target.value;

    setSelectedAccountPeriod(value);
    const today = dayjs(); // using dayjs for simplicity
    let from = "",
      to = "";

    switch (value) {
      case "Today":
        from = to = today.format("YYYY-MM-DD");
        break;
      case "Yesterday":
        from = to = today.subtract(1, "day").format("YYYY-MM-DD");
        break;
      case "Current Week":
        from = today.startOf("week").format("YYYY-MM-DD");
        to = today.endOf("week").format("YYYY-MM-DD");
        break;
      case "Last Week":
        from = today.subtract(1, "week").startOf("week").format("YYYY-MM-DD");
        to = today.subtract(1, "week").endOf("week").format("YYYY-MM-DD");
        break;
      case "Current Month":
        from = today.startOf("month").format("YYYY-MM-DD");
        to = today.endOf("month").format("YYYY-MM-DD");
        break;
      case "Last Month":
        from = today.subtract(1, "month").startOf("month").format("YYYY-MM-DD");
        to = today.subtract(1, "month").endOf("month").format("YYYY-MM-DD");
        break;
      case "Account Period":
        from = "2025-04-01"; // Example accounting year start
        to = "2026-03-31"; // Example accounting year end
        break;
      case "Custom Date":
        // Let user choose later
        break;
    }

    //alert(from)
    setDateRange({ from, to });
  };


  const handleSelectOption = () => {
    fetchPurchaseInvoiceReportByDate();
    //setSelectedOption(e);
  };
  useEffect(() => {
    if(ledgerId){
     fetchPurchaseInvoiceReportByDate(); 
    }
   }, [ledgerId]);
   useEffect(() => {
    if(productId){
     fetchPurchaseInvoiceReportByDate(); 
    }
   }, [productId]);
   useEffect(() => {
    if(categoryId){
     fetchPurchaseInvoiceReportByDate(); 
    }
   }, [categoryId]);
   useEffect(() => {
    if(subCategoryId){
     fetchPurchaseInvoiceReportByDate(); 
    }
   }, [subCategoryId]);
  const fetchPurchaseInvoiceReportByDate = async () => {

    if (selectedOption == "Date") {
      alert(selectedCheckBoxOption)
       const loadData = {
      StartDate: dateRange.from,
      EndDate: dateRange.to,
      ReportMap: "Date",
    };
      try {
        const response = await apiRequest("/getPurchaseInvoiceByDate", false, {
          method: "POST",
          body: JSON.stringify(loadData),
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (response.success) {
          let totalAmount = 0.0;
          let basicAmount = 0;
          let qty = 0;

          const groupedByVoucher = response.data.reduce((acc, product) => {
            const enterDate = product.EnterDate;

            if (!acc[enterDate]) {
              acc[enterDate] = {
                EnterDate: enterDate,
                products: [],
                totalAmount: 0,
              };
            }
            acc[enterDate].products.push({
              ProductId: product.ProductId,
              VoucherNo: product.VoucherNo,
              ProductGrpId: product.ProductGrpId,
              ProductSubGrpId: product.ProductSubGrpId,
              SalesmanId: product.SalesmanId,
              LedgerId: product.LedgerId,
              Godown: product.Godown,
              Unit: product.Unit,
              Qty: product.Qty,
              PurchaseRate: product.PurchaseRate,
              BasicAmount: product.BasicAmount,
              NetAmount: product.NetAmount,
              PaymentType: product.PaymentType,
              Remarks: product.Remarks,
              EnterBy: product.EnterBy,
              EnterDate: product.EnterDate,
              Gadget: product.Gadget,
              PSGImg: product.PSGImg,
              ProductDesc: product.product.ProductDesc,
            });
            basicAmount += parseFloat(product.BasicAmount);
            qty += Number(product.Qty);
            acc[enterDate].totalAmount += product.NetAmount;

            return acc;
          }, {});

          setVoucherGroups(Object.values(groupedByVoucher));
          setTotalQty(qty);
          settotalBaseAmount(basicAmount);
        } else {
        }
      } catch (error) {
        alert(error);
        console.error("Error fetching products:", error);
      }
    } else if (selectedOption == "Number") {
       const loadData = {
        StartDate: dateRange.from,
        EndDate: dateRange.to,
        ReportMap: "Voucher",
      };
      try {
        const response = await apiRequest("/getPurchaseInvoiceByDate", false, {
          method: "POST",
          body: JSON.stringify(loadData),
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (response.success) {
          let totalAmount = 0.0;
          let basicAmount = 0;
          let qty = 0;
          const groupedByVoucher = response.data.reduce((acc, product) => {
            const voucherNo = product.VoucherNo;

            if (!acc[voucherNo]) {
              acc[voucherNo] = {
                VoucherNo: voucherNo,
                products: [],
                totalAmount: 0,
              };
            }
            acc[voucherNo].products.push({
              ProductId: product.ProductId,
              ProductGrpId: product.ProductGrpId,
              ProductSubGrpId: product.ProductSubGrpId,
              SalesmanId: product.SalesmanId,
              LedgerId: product.LedgerId,
              Godown: product.Godown,
              Unit: product.Unit,
              Qty: product.Qty,
              PurchaseRate: product.PurchaseRate,
              BasicAmount: product.BasicAmount,
              NetAmount: product.NetAmount,
              PaymentType: product.PaymentType,
              Remarks: product.Remarks,
              EnterBy: product.EnterBy,
              EnterDate: product.EnterDate,
              Gadget: product.Gadget,
              PSGImg: product.PSGImg,
              ProductDesc: product.product.ProductDesc,
            });
            basicAmount += parseFloat(product.BasicAmount);
            qty += Number(product.Qty);
            acc[voucherNo].totalAmount += product.NetAmount;

            return acc;
          }, {});

          setVoucherGroups(Object.values(groupedByVoucher));
          setTotalQty(qty);
          settotalBaseAmount(basicAmount);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    } else if (selectedOption == "Vendor") {
      const loadData = {
        StartDate: dateRange.from,
        EndDate: dateRange.to,
        ReportMap: "Vendor",
        LedgerId: ledgerId,
      };
      try {
        const response = await apiRequest("/getPurchaseInvoiceByDate", false, {
          method: "POST",
          body: JSON.stringify(loadData),
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (response.success) {
          let totalAmount = 0.0;
          let basicAmount = 0;
          let qty = 0;
          const groupedByVoucher = response.data.reduce((acc, product) => {
            const vendor = product.ledger.GlDesc;

            if (!acc[vendor]) {
              acc[vendor] = {
                GlDesc: vendor,
                products: [],
                totalAmount: 0,
              };
            }
            acc[vendor].products.push({
              ProductId: product.ProductId,
              ProductGrpId: product.ProductGrpId,
              ProductSubGrpId: product.ProductSubGrpId,
              SalesmanId: product.SalesmanId,
              LedgerId: product.LedgerId,
              Godown: product.Godown,
              Unit: product.Unit,
              Qty: product.Qty,
              PurchaseRate: product.PurchaseRate,
              BasicAmount: product.BasicAmount,
              NetAmount: product.NetAmount,
              PaymentType: product.PaymentType,
              Remarks: product.Remarks,
              EnterBy: product.EnterBy,
              EnterDate: product.EnterDate,
              Gadget: product.Gadget,
              PSGImg: product.PSGImg,
              ProductDesc: product.product.ProductDesc,
              GlDesc:product.ledger.GlDesc,
              GlCategory:product.ledger.GlCategory,
            });
            basicAmount += parseFloat(product.BasicAmount);
            qty += Number(product.Qty);
            acc[vendor].totalAmount += product.NetAmount;

            return acc;
          }, {});

          setVoucherGroups(Object.values(groupedByVoucher));
          setTotalQty(qty);
          settotalBaseAmount(basicAmount);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    } else if (selectedOption == "Product") {

      const loadData = {
        StartDate: dateRange.from,
        EndDate: dateRange.to,
        ReportMap: "Product",
        ProductId:productId
      };
      try {
        const response = await apiRequest("/getPurchaseInvoiceByDate", false, {
          method: "POST",
          body: JSON.stringify(loadData),
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (response.success) {
          let totalAmount = 0.0;
          let basicAmount = 0;
          let qty = 0;
          const groupedByVoucher = response.data.reduce((acc, product) => {
            const productId = product.product.ProductId;
             const productDesc = product.product.ProductDesc;

            if (!acc[productId]) {
              acc[productId] = {
                ProductId: productId,
                ProductDesc: productDesc,
                products: [],
                totalAmount: 0,
              };
            }
            acc[productId].products.push({
              ProductId: product.ProductId,
              ProductGrpId: product.ProductGrpId,
              ProductSubGrpId: product.ProductSubGrpId,
              SalesmanId: product.SalesmanId,
              LedgerId: product.LedgerId,
              Godown: product.Godown,
              Unit: product.Unit,
              Qty: product.Qty,
              PurchaseRate: product.PurchaseRate,
              BasicAmount: product.BasicAmount,
              NetAmount: product.NetAmount,
              PaymentType: product.PaymentType,
              Remarks: product.Remarks,
              EnterBy: product.EnterBy,
              EnterDate: product.EnterDate,
              Gadget: product.Gadget,
              PSGImg: product.PSGImg,
              ProductDesc: product.product.ProductDesc,
              GlDesc:product.ledger.GlDesc,
              GlCategory:product.ledger.GlCategory,
            });
            basicAmount += parseFloat(product.BasicAmount);
            qty += Number(product.Qty);
            acc[productId].totalAmount += product.NetAmount;

            return acc;
          }, {});

          setVoucherGroups(Object.values(groupedByVoucher));
          setTotalQty(qty);
          settotalBaseAmount(basicAmount);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    } else if (selectedOption == "Group") {
      const loadData = {
        StartDate: dateRange.from,
        EndDate: dateRange.to,
        ReportMap: "Group",
        CategoryId:categoryId
      };
      try {
        const response = await apiRequest("/getPurchaseInvoiceByDate", false, {
          method: "POST",
          body: JSON.stringify(loadData),
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (response.success) {
          let totalAmount = 0.0;
          let basicAmount = 0;
          let qty = 0;
          const groupedByVoucher = response.data.reduce((acc, product) => {
             const categoryId = product.category.CategoryId;
             const categoryDesc = product.category.CategoryDesc;

            if (!acc[categoryId]) {
              acc[categoryId] = {
                CategoryId: categoryId,
                CategoryDesc: categoryDesc,
                products: [],
                totalAmount: 0,
              };
            }
            acc[categoryId].products.push({
              ProductId: product.ProductId,
              ProductGrpId: product.ProductGrpId,
              ProductSubGrpId: product.ProductSubGrpId,
              SalesmanId: product.SalesmanId,
              LedgerId: product.LedgerId,
              Godown: product.Godown,
              Unit: product.Unit,
              Qty: product.Qty,
              PurchaseRate: product.PurchaseRate,
              BasicAmount: product.BasicAmount,
              NetAmount: product.NetAmount,
              PaymentType: product.PaymentType,
              Remarks: product.Remarks,
              EnterBy: product.EnterBy,
              EnterDate: product.EnterDate,
              Gadget: product.Gadget,
              PSGImg: product.PSGImg,
              ProductDesc: product.product.ProductDesc,
              GlDesc:product.ledger.GlDesc,
              GlCategory:product.ledger.GlCategory,
            });
            basicAmount += parseFloat(product.BasicAmount);
            qty += Number(product.Qty);
            acc[categoryId].totalAmount += product.NetAmount;

            return acc;
          }, {});

          setVoucherGroups(Object.values(groupedByVoucher));
          setTotalQty(qty);
          settotalBaseAmount(basicAmount);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    } else if (selectedOption == "Sub Group") {

      const loadData = {
        StartDate: dateRange.from,
        EndDate: dateRange.to,
        ReportMap: "Sub Group",
        ProductSubGrpId:subCategoryId
      };
      try {
        const response = await apiRequest("/getPurchaseInvoiceByDate", false, {
          method: "POST",
          body: JSON.stringify(loadData),
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (response.success) {
          let totalAmount = 0.0;
          let basicAmount = 0;
          let qty = 0;
          const groupedByVoucher = response.data.reduce((acc, product) => {
             const productSubGrpId = product.sub_category.ProductSubGrpId;
             const productSubGrpDesc = product.sub_category.ProductSubGrpDesc;

            if (!acc[productSubGrpId]) {
              acc[productSubGrpId] = {
                ProductSubGrpId: productSubGrpId,
                ProductSubGrpDesc: productSubGrpDesc,
                products: [],
                totalAmount: 0,
              };
            }
            acc[productSubGrpId].products.push({
              ProductId: product.ProductId,
              ProductGrpId: product.ProductGrpId,
              ProductSubGrpId: product.ProductSubGrpId,
              SalesmanId: product.SalesmanId,
              LedgerId: product.LedgerId,
              Godown: product.Godown,
              Unit: product.Unit,
              Qty: product.Qty,
              PurchaseRate: product.PurchaseRate,
              BasicAmount: product.BasicAmount,
              NetAmount: product.NetAmount,
              PaymentType: product.PaymentType,
              Remarks: product.Remarks,
              EnterBy: product.EnterBy,
              EnterDate: product.EnterDate,
              Gadget: product.Gadget,
              PSGImg: product.PSGImg,
              ProductDesc: product.product.ProductDesc,
              GlDesc:product.ledger.GlDesc,
              GlCategory:product.ledger.GlCategory,
            });
            basicAmount += parseFloat(product.BasicAmount);
            qty += Number(product.Qty);
            acc[productSubGrpId].totalAmount += product.NetAmount;

            return acc;
          }, {});

          setVoucherGroups(Object.values(groupedByVoucher));
          setTotalQty(qty);
          settotalBaseAmount(basicAmount);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    }

  };

  const fetchLedgerVendor = async () => {
  
      const response = await apiRequest("/getLedgerVendor", false);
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

  const fetchCategories = async () => {
    try {
       const response = await apiRequest("/getCategory", false);
      if (response.success) {
        const simplifiedCategory = response.category.map((category) => ({
          CategoryId: category.CategoryId,
          CategoryDesc: category.CategoryDesc,
          Status: category.Status,
          EnterDate: category.EnterDate,
          CategoryImg: category.CategoryImg,
        }));
        setCategories(simplifiedCategory); // Make sure you have this state setter
      } else {
        console.error("API request was not successful");
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchSubCategories = async () => {
    try {
      
      const response = await apiRequest("/getSubCategory", false);
      if (response.success) {
        const categorylist = response.subcategory.map((subcategory) => ({
          ProductSubGrpId: subcategory.ProductSubGrpId,
          ProductSubGrpDesc: subcategory.ProductSubGrpDesc,
           ProductGrpId: subcategory.ProductGrpId,
          Status: subcategory.Status,
          EnterDate: subcategory.EnterDate,
          PSGImg: subcategory.PSGImg,
        }));

        setSubCategories(categorylist); // Make sure you have this state setter
      } else {
        console.error("API request was not successful");
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    fetchSubCategories();
  }, []);

  useEffect(() => {
    fetchCategories();
  }, []); 

  useEffect(() => {
    fetchProduct();
  }, []);

    useEffect(() => {
        fetchLedgerVendor();
      }, []);

  return (
    <div className="flex bg-white h-screen">
      <div className="flex flex-col px-3">
        <div className="flex justify-between items-center">
          <div className="flex flex-col justify-between items-start bg-green-50  py-1 px-2">
            <h className="font-bold">Company Name</h>
            <p className="text-sm text-gray-600">Purchase Invoice register</p>
            <p className="text-sm text-gray-600">Date from</p>
          </div>
          <p className="mt-2 text-sm text-gray-600 bg-green-100 px-2">
            {dateRange?.from && `From: ${dateRange?.from}`}{" "}
            {dateRange?.to && `To: ${dateRange?.to}`}
          </p>
        </div>
        <div className="font-semibold text-md py-2 px-2 text-start text-md bg-green-50 text-green-800">{`Report: ${selectedOption} Wise`}</div>
        <hr className=" py-1 border-gray-200"></hr>
        <table className="w-full table-fixed rounded-lg overflow-hidden">
          <thead>
            {selectedOption == "Date" ? 
              <tr className="text-sm font-semibold text-gray-700">
                <th className="text-start text-md">Date</th>
                <th className="text-start w-[300px]">Product</th>
                <th className="text-start w-[100px]">Unit</th>
                <th className="text-end">Quantity</th>
                <th className="text-end">Basic Amount</th>
                <th className="text-end">Net Amount</th>
              
              </tr>
             : selectedOption == "Number" ?
              <tr className="text-sm font-semibold text-gray-700">
                <th className="text-start">Voucher No</th>
                <th className="text-start">Product</th>
                <th className="text-start">Unit</th>
                <th className="text-end">Quantity</th>
                <th className="text-end">Basic Amount</th>
                <th className="text-end">Net Amount</th>
              </tr>
              : selectedOption == "Product" ?
              <tr className="text-sm font-semibold text-gray-700">
                <th className="text-start">Product</th>
                <th className="text-start">Unit</th>
                <th className="text-end">Quantity</th>
                <th className="text-end">Basic Amount</th>
                <th className="text-end">Net Amount</th>
              </tr>
              :selectedOption == "Vendor" ?
              <tr className="text-sm font-semibold text-gray-700">
                <th className="text-start">Name</th>
                <th className="text-start w-[300px]">Product</th>
                <th className="text-start w-[100px]">Unit</th>
                <th className="text-end">Quantity</th>
                <th className="text-end">Basic Amount</th>
                <th className="text-end">Net Amount</th>
              </tr>
              :selectedOption == "Group" ?
              <tr className="text-sm font-semibold text-gray-700">
                <th className="text-start">Group</th>
                <th className="text-start">Unit</th>
                <th className="text-end">Quantity</th>
                <th className="text-end">Basic Amount</th>
                <th className="text-end">Net Amount</th>
              </tr>
              :selectedOption == "Sub Group" ?
              <tr className="text-sm font-semibold text-gray-700">
                <th className="text-start">Sub Group</th>
                <th className="text-start">Unit</th>
                <th className="text-end">Quantity</th>
                <th className="text-end">Basic Amount</th>
                <th className="text-end">Net Amount</th>
              </tr>
              :<tr className="text-sm font-semibold text-gray-700">
                <th className="text-start">Name</th>
                <th className="text-start">Product</th>
                <th className="text-start">Unit</th>
                <th className="text-end">Quantity</th>
                <th className="text-end">Basic Amount</th>
                <th className="text-end">Net Amount</th>
              </tr>
            }
          </thead>
          <tbody className="border-1 border-slate-300 px-3">
            {
              voucherGroups.length > 0 ? (
                selectedOption == "Date" ? 
                (
                  voucherGroups.flatMap((date) => {
                    let i = 0;
                    let qty = 0;
                    let basicAmount=0;
                    let totalAmount=0;
                    return date.products.flatMap((product, index) => {
                      i++;
                      qty += parseFloat(product.Qty)
                      basicAmount += parseFloat(product.BasicAmount)
                      totalAmount += parseFloat(product.NetAmount)
                      const rows = [];
                      // Main product row
                      rows.push(
                        <tr
                          key={``}
                          className={
                            index === 0 ? "border-t-1  border-gray-200 px-2" : ""
                          }
                        >
                          <td className="font-medium text-blue-400 text-start text-sm">
                            {index === 0 ? date.EnterDate.substring(0, 10) : ""}
                          </td>
                          <td className="text-start text-sm">{product.ProductDesc}</td>
                          <td className="text-start text-sm">{product.Unit}</td>
                          <td className="text-end text-sm">{product.Qty}</td>
                          <td className="text-end text-sm">{product.BasicAmount}</td>
                          <td className="text-end text-sm">{product.NetAmount}</td>
                        </tr>
                      );
                      // Extra row after the last product
                      if (i === 1) {
                        
                      }else{
                        if (i === date.products.length) {
                          if(selectedCheckBoxOption){
                           rows.push(
                          <tr key={``} className="border border-t-1 border-gray-200 bg-slate-100">
                            <td>Remarks</td>
                            <td className="text-start font-semibold text-sm" colSpan={6}>{product?.Remarks || "N/A"}</td>
                          </tr>
                        );
                          }
                        rows.push(
                          <tr key={`${date.LedgerId}-summary`} className="border border-t-1 border-gray-200 bg-slate-100">
                            <td></td>
                             <td></td>
                            <td className="text-start font-semibold text-sm">Total</td>
                            <td className="text-end font-semibold text-sm">{qty}</td>
                            <td className="text-end font-semibold text-sm">{basicAmount}</td>
                            <td className="text-end font-semibold text-sm">{totalAmount}</td>
                          </tr>
                        );
                      }
                      }

                      return rows;
                    });
                  })
                )
                // (
                //   voucherGroups.map((voucher, i) =>
                //     voucher.products.map((product, index) => (
                //       <tr
                //         key={`${index}`}
                //         className={
                //           index === 0 ? "border-t-1 py-1 border-gray-200 px-2" : ""
                //         }
                //       >
                //         {/* Show voucher number only for the first product */}

                //         <td className="font-medium text-blue-400 text-start text-md">
                //           {index === 0
                //             ? voucher.EnterDate.substring(0, 10)
                //             : ""}
                //         </td>
                //         <td className="font-medium text-blue-400 text-start text-md">
                //           {index === 0 ? product.VoucherNo : ""}
                //         </td>
                //         <td className="text-start text-blue-500 text-md">{`${product.ProductDesc}`}</td>
                //         <td className="text-start text-md">{product.Unit}</td>
                //         <td className="text-end text-md">{product.Qty}</td>
                //         <td className="text-end text-md">{product.BasicAmount}</td>
                //         <td className="text-end text-md">{product.NetAmount}</td>
                //       </tr>
                //     ))
                //   )
                // )
                 : selectedOption == "Number" ? (
                  voucherGroups.flatMap((voucher) => {
                    let i = 0;
                    let qty = 0;
                    let basicAmount=0;
                    let totalAmount=0;
                    return voucher.products.flatMap((product, index) => {
                      i++;
                      qty += parseFloat(product.Qty)
                      basicAmount += parseFloat(product.BasicAmount)
                      totalAmount += parseFloat(product.NetAmount)
                      const rows = [];
                      // Main product row
                      rows.push(
                        <tr
                          key={`${voucher.VoucherNo}-${product.ProductId}-${index}`}
                          className={
                            index === 0 ? "border-t-1  border-gray-200 px-2" : ""
                          }
                        >
                          <td className="font-medium text-blue-400 text-start text-sm">
                            {index === 0 ? voucher.VoucherNo : ""}
                          </td>
                          <td className="text-start text-blue-500 text-sm">
                            {`${product.ProductDesc}`}
                          </td>
                          <td className="text-start text-sm">{product.Unit}</td>
                          <td className="text-end text-sm">{product.Qty}</td>
                          <td className="text-end text-sm">{product.BasicAmount}</td>
                          <td className="text-end text-sm">{product.NetAmount}</td>
                        </tr>
                      );
                      // Extra row after the last product
                      if (i === 1) {
                        
                      }else{
                        if (i === voucher.products.length) {
                          if(selectedCheckBoxOption){
                           rows.push(
                          <tr key={``} className="border border-t-1 border-gray-200 bg-slate-100">
                            <td>Remarks</td>
                            <td className="text-start font-semibold text-sm " colSpan={5}>{product?.Remarks || "N/A"}</td>
                          </tr>
                        );
                          }
                        rows.push(
                          <tr key={`${voucher.VoucherNo}-summary`} className="border border-t-1 border-gray-200 bg-slate-100">
                            <td></td>
                            <td></td>
                            <td className="text-start font-semibold text-sm">Total</td>
                            <td className="text-end font-semibold text-sm">{qty}</td>
                            <td className="text-end font-semibold text-sm">{basicAmount}</td>
                            <td className="text-end font-semibold text-sm">{totalAmount}</td>
                          </tr>
                        );
                      }
                      }

                      return rows;
                    });
                  })
                ):selectedOption == "Vendor" ? (
                  voucherGroups.flatMap((vendor) => {
                    let i = 0;
                    let qty = 0;
                    let basicAmount=0;
                    let totalAmount=0;
                    return vendor.products.flatMap((product, index) => {
                      i++;
                      qty += parseFloat(product.Qty)
                      basicAmount += parseFloat(product.BasicAmount)
                      totalAmount += parseFloat(product.NetAmount)
                      const rows = [];
                      // Main product row
                      rows.push(
                        <tr
                          key={`${vendor.LedgerId}`}
                          className={
                            index === 0 ? "border-t-1  border-gray-200 px-2" : ""
                          }
                        >
                          <td className="font-medium text-blue-400 text-start text-sm">
                            {index === 0 ? vendor.GlDesc : ""}
                          </td>
                          <td className="text-start text-sm">{product.ProductDesc}</td>
                          <td className="text-start text-sm">{product.Unit}</td>
                          <td className="text-end text-sm">{product.Qty}</td>
                          <td className="text-end text-sm">{product.BasicAmount}</td>
                          <td className="text-end text-sm">{product.NetAmount}</td>
                        </tr>
                      );
                      // Extra row after the last product
                      if (i === 1) {
                        
                      }else{
                        if (i === vendor.products.length) {
                        rows.push(
                          <tr key={`${vendor.LedgerId}-summary`} className="border border-t-1 border-gray-200 bg-slate-100">
                            <td></td>
                            <td></td>
                            <td className="text-start font-semibold text-sm">Total</td>
                            <td className="text-end font-semibold text-sm">{qty}</td>
                            <td className="text-end font-semibold text-sm">{basicAmount}</td>
                            <td className="text-end font-semibold text-sm">{totalAmount}</td>
                          </tr>
                        );
                      }
                      }

                      return rows;
                    });
                  })
                ): selectedOption == "Product" ?
                ( voucherGroups.flatMap((pro) => {
                    let i = 0;
                    let qty = 0;
                    let basicAmount=0;
                    let totalAmount=0;
                    return pro.products.flatMap((product, index) => {
                      i++;
                      qty += parseFloat(product.Qty)
                      basicAmount += parseFloat(product.BasicAmount)
                      totalAmount += parseFloat(product.NetAmount)
                      const rows = [];
                      // Main product row
                      rows.push(
                        <tr
                          key={`${pro.ProductId}`}
                          className={
                            index === 0 ? "border-t-1  border-gray-200 px-2" : ""
                          }
                        >
                          <td className="font-medium text-blue-400 text-start text-sm">
                            {index === 0 ? pro.ProductDesc : ""}
                          </td>
                          
                          <td className="text-start text-sm">{product.Unit}</td>
                          <td className="text-end text-sm">{product.Qty}</td>
                          <td className="text-end text-sm">{product.BasicAmount}</td>
                          <td className="text-end text-sm">{product.NetAmount}</td>
                        </tr>
                      );
                      // Extra row after the last product
                      if (i === 1) {
                        
                      }else{
                        if (i === pro.products.length) {
                        rows.push(
                          <tr key={`${pro.VoucherNo}-summary`} className="border border-t-1 border-gray-200 bg-slate-100">
                            <td></td>
                            <td className="text-start font-semibold text-sm">Total</td>
                            <td className="text-end font-semibold text-sm">{qty}</td>
                            <td className="text-end font-semibold text-sm">{basicAmount}</td>
                            <td className="text-end font-semibold text-sm">{totalAmount}</td>
                          </tr>
                        );
                      }
                      }

                      return rows;
                    });
                  })):selectedOption == "Group" ?
                ( voucherGroups.flatMap((group) => {
                    let i = 0;
                    let qty = 0;
                    let basicAmount=0;
                    let totalAmount=0;
                    return group.products.flatMap((product, index) => {
                      i++;
                      qty += parseFloat(product.Qty)
                      basicAmount += parseFloat(product.BasicAmount)
                      totalAmount += parseFloat(product.NetAmount)
                      const rows = [];
                      // Main product row
                      rows.push(
                        <tr
                          key={`${group.CategoryId}`}
                          className={
                            index === 0 ? "border-t-1  border-gray-200 px-2" : ""
                          }
                        >
                          <td className="font-medium text-blue-400 text-start text-sm">
                            {index === 0 ? group.CategoryDesc : ""}
                          </td>
                          
                          <td className="text-start text-sm">{product.Unit}</td>
                          <td className="text-end text-sm">{product.Qty}</td>
                          <td className="text-end text-sm">{product.BasicAmount}</td>
                          <td className="text-end text-sm">{product.NetAmount}</td>
                        </tr>
                      );
                      // Extra row after the last product
                      if (i === 1) {
                        
                      }else{
                        if (i === group.products.length) {
                        rows.push(
                          <tr key={`${group.VoucherNo}-summary`} className="border border-t-1 border-gray-200 bg-slate-100">
                            <td></td>
                            <td className="text-start font-semibold text-sm">Total</td>
                            <td className="text-end font-semibold text-sm">{qty}</td>
                            <td className="text-end font-semibold text-sm">{basicAmount}</td>
                            <td className="text-end font-semibold text-sm">{totalAmount}</td>
                          </tr>
                        );
                      }
                      }

                      return rows;
                    });
                  }))
                  :selectedOption == "Sub Group" ?
                  ( voucherGroups.flatMap((subGroup) => {
                    let i = 0;
                    let qty = 0;
                    let basicAmount=0;
                    let totalAmount=0;
                    return subGroup.products.flatMap((product, index) => {
                      i++;
                      qty += parseFloat(product.Qty)
                      basicAmount += parseFloat(product.BasicAmount)
                      totalAmount += parseFloat(product.NetAmount)
                      const rows = [];
                      // Main product row
                      rows.push(
                        <tr
                          key={`${subGroup.ProductSubGrpId}`}
                          className={
                            index === 0 ? "border-t-1  border-gray-200 px-2" : ""
                          }
                        >
                          <td className="font-medium text-blue-400 text-start text-sm">
                            {index === 0 ? subGroup.ProductSubGrpDesc : ""}
                          </td>
                          
                          <td className="text-start text-sm">{product.Unit}</td>
                          <td className="text-end text-sm">{product.Qty}</td>
                          <td className="text-end text-sm">{product.BasicAmount}</td>
                          <td className="text-end text-sm">{product.NetAmount}</td>
                        </tr>
                      );
                      // Extra row after the last product
                      if (i === 1) {
                        
                      }else{
                        if (i === subGroup.products.length) {
                        rows.push(
                          <tr key={`${subGroup.ProductSubGrpId}-summary`} className="border border-t-1 border-gray-200 bg-slate-100">
                            <td></td>
                            <td className="text-start font-semibold text-sm">Total</td>
                            <td className="text-end font-semibold text-sm">{qty}</td>
                            <td className="text-end font-semibold text-sm">{basicAmount}</td>
                            <td className="text-end font-semibold text-sm">{totalAmount}</td>
                          </tr>
                        );
                      }
                      }

                      return rows;
                    });
                  }))
                  :( voucherGroups.flatMap((pro) => {
                    let i = 0;
                    let qty = 0;
                    let basicAmount=0;
                    let totalAmount=0;
                    return pro.products.flatMap((product, index) => {
                      i++;
                      qty += parseFloat(product.Qty)
                      basicAmount += parseFloat(product.BasicAmount)
                      totalAmount += parseFloat(product.NetAmount)
                      const rows = [];
                      // Main product row
                      rows.push(
                        <tr
                          key={`${pro.ProductId}`}
                          className={
                            index === 0 ? "border-t-1  border-gray-200 px-2" : ""
                          }
                        >
                          <td className="font-medium text-blue-400 text-start text-md">
                            {index === 0 ? pro.ProductDesc : ""}
                          </td>
                          <td className="text-start text-blue-500 text-md">
                            {`${product.Unit}`}
                          </td>
                          <td className="text-start text-md">{product.Unit}</td>
                          <td className="text-start text-md">{product.Qty}</td>
                          <td className="text-end text-md">{product.BasicAmount}</td>
                          <td className="text-end text-md">{product.NetAmount}</td>
                        </tr>
                      );
                      // Extra row after the last product
                      if (i === 1) {
                        
                      }else{
                        if (i === pro.products.length) {
                        rows.push(
                          <tr key={`${pro.VoucherNo}-summary`} className="border border-t-1 border-gray-200 bg-slate-100">
                            <td></td>
                            <td></td>
                            <td className="text-start font-semibold text-sm">Total</td>
                            <td className="text-end font-semibold text-sm">{qty}</td>
                            <td className="text-end font-semibold text-sm">{basicAmount}</td>
                            <td className="text-end font-semibold text-sm">{totalAmount}</td>
                          </tr>
                        );
                      }
                      }

                      return rows;
                    });
                  }))
              ) : (
                <tr>
                  <td className=" text-end p-5 text-yellow-600" colSpan={4}>
                    No record found to display.
                  </td>
                </tr>
              )
              //<div className="items-center justify-center p-5">No data</div>
            }
            {selectedOption == "Date" ? (
              <tr className="border border-t-1 border-gray-200">
                <td></td>
                 <td></td>
                <td className="font-semibold text-start text-orange-600">Grand Total</td>
                <td className="font-semibold text-end text-orange-600">{totalQty}</td>
                <td className="font-semibold text-end text-orange-600">{totalBaseAmount}</td>
                <td className="font-bold text-end text-orange-600">
                  {totalBaseAmount}
                </td>
              </tr>
            ) : selectedOption == "Number" ? (
              <tr className="border border-t-1 border-gray-200">
                <td></td>
              
                <td></td>
                <td className="font-semibold text-start text-orange-600">Grand Total</td>
                <td className="font-semibold text-end text-orange-600">{totalQty}</td>
                <td className="font-semibold text-end text-orange-600">{totalBaseAmount}</td>
                <td className="font-bold text-end text-orange-600">
                  {totalBaseAmount}
                </td>
              </tr>
            ) :selectedOption == "Product" ? (
              <tr className="border border-t-1 border-gray-200">
                <td></td>
                <td className="font-semibold text-start text-orange-600">Grand Total</td>
                <td className="font-semibold text-end text-orange-600">{totalQty}</td>
                <td className="font-semibold text-end text-orange-600">{totalBaseAmount}</td>
                <td className="font-bold text-end text-orange-600">
                  {totalBaseAmount}
                </td>
              </tr>
            ) : selectedOption == "Vendor" ? (
              <tr className="border border-t-1 border-gray-200">
                <td></td>
                <td></td>
                <td className="font-semibold text-start text-orange-600">Grand Total</td>
                <td className="font-semibold text-end text-orange-600">{totalQty}</td>
                <td className="font-semibold text-end text-orange-600">{totalBaseAmount}</td>
                <td className="font-bold text-end text-orange-600">
                  {totalBaseAmount}
                </td>
              </tr>
            ) :selectedOption == "Group" ? (
              <tr className="border border-t-1 border-gray-200">
                <td></td>
                <td className="font-semibold text-start text-orange-600">Grand Total</td>
                <td className="font-semibold text-end text-orange-600">{totalQty}</td>
                <td className="font-semibold text-end text-orange-600">{totalBaseAmount}</td>
                <td className="font-bold text-end text-orange-600">
                  {totalBaseAmount}
                </td>
              </tr>
            ) :selectedOption == "Sub Group" ? (
              <tr className="border border-t-1 border-gray-200">
                <td></td>
                <td className="font-semibold text-start text-orange-600">Grand Total</td>
                <td className="font-semibold text-end text-orange-600">{totalQty}</td>
                <td className="font-semibold text-end text-orange-600">{totalBaseAmount}</td>
                <td className="font-bold text-end text-orange-600">
                  {totalBaseAmount}
                </td>
              </tr>
            ) :(
              <tr className="border border-t-1 border-gray-200 ">
                <td></td>
                <td className="font-semibold text-start text-orange-600">Grand Total</td>
                <td className="font-semibold text-start"></td>
                <td className="font-semibold text-end  text-orange-600">{totalQty}</td>
                <td className="font-semibold text-end  text-orange-600">{totalBaseAmount}</td>
                <td className="font-bold text-end  text-orange-600">
                  {totalBaseAmount}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {alertDialog && (
        <div className="fixed inset-0 bg-transparent bg-opacity-50 flex  justify-center items-center z-50">
          <div className="bg-white rounded shadow-xl w-full max-w-2xl">
            <div className="flex flex-col">
              <div className="flex justify-between items-center px-2 py-0.5 bg-gradient-to-r from-green-700  to-green-700 text-white">
                <h2>Purchase Invoice Register</h2> <MdClear></MdClear>
              </div>
              <div className="flex text-start px-2 py-2">
                <div className="flex justify-evenly items-center">
                  <div className="flex space-x-1 gap-2">
                    <label class="text-sm font-medium text-gray-700 mb-1 flex items-center">
                      <i class="fas fa-play-circle mr-2 text-indigo-500"></i>
                      Date
                    </label>
                    <select
                      value={selecteAccountPeriod}
                      onChange={handleSelectChangeDate}
                      className=" w-full
                    focus:outline-none border border-gray-200 focus:ring-1 focus:ring-blue-400 px-4 py-1 rounded"
                    >
                      <option>Today</option>
                      <option>Yesterday</option>
                      <option>Current Week</option>
                      <option>Last Week</option>
                      <option>Current Month</option>
                      <option>Last Month</option>
                      <option selected>Account Period</option>
                      <option>Custom Date</option>
                    </select>
                  </div>
                  <div className="flex gap-2 ml-3">
                    <label class="text-sm font-medium text-gray-700 mb-1 flex items-center">
                      From
                    </label>
                    <input
                      disabled={
                        selecteAccountPeriod === "Custom Date" ? false : true
                      }
                      type="date"
                      className="w-full px-4 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent  bg-slate-200"
                      value={dateRange?.from}
                      onChange={(e) =>
                        setDateRange({ ...dateRange, from: e.target.value })
                      }
                      // onChange={(e) => setSelectedDate(e.target.value)}
                    />
                  </div>
                  <div className="flex gap-2">
                    <label class="text-sm font-medium text-gray-700 mb-1 flex items-center">
                      <i class="fas fa-play-circle mr-2 text-indigo-500"></i>
                      To
                    </label>
                    <input
                      disabled={
                        selecteAccountPeriod === "Custom Date" ? false : true
                      }
                      className="w-full px-4 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent  bg-slate-200"
                      value={dateRange?.to}
                      onChange={(e) =>
                        setDateRange({ ...dateRange, to: e.target.value })
                      }
                      type="date"
                    />
                  </div>
                </div>
              </div>
              <label className="text-start px-2 py-2 text-sm">
                Report Option
              </label>
              <div className="flex justify-between">
                <div className="w-full ">
                  <div className="flex flex-col items-start px-2 space-y-3">
                    <div className="flex gap-2">
                      <input
                        type="radio"
                        id="option1"
                        checked={selectedOption === "Date"}
                        value="Date"
                        onChange={(e) => setSelectedOption(e.target.value)}
                        name="reportOption"
                        className="space-x-10"
                      />
                      <label htmlFor="option1">Date</label>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="radio"
                        id="option2"
                        checked={selectedOption === "Number"}
                        value="Number"
                        onChange={(e) => setSelectedOption(e.target.value)}
                        name="reportOption"
                        className="space-x-10"
                      />
                      <label htmlFor="option2">Number</label>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="radio"
                        id="option3"
                        value="Vendor"
                        onChange={(e) => setSelectedOption(e.target.value)}
                        name="reportOption"
                        className="space-x-10"
                      />
                      <label htmlFor="option3">Vendor</label>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="radio"
                        id="option4"
                        name="reportOption"
                        value="Product"
                        onChange={(e) => setSelectedOption(e.target.value)}
                        className="space-x-10"
                      />
                      <label htmlFor="option4">Product</label>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="radio"
                        id="option5"
                        name="reportOption"
                        value="Group"
                        onChange={(e) => setSelectedOption(e.target.value)}
                        className="space-x-10"
                      />
                      <label htmlFor="option5">Group</label>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="radio"
                        id="option6"
                        name="reportOption"
                        value="Sub Group"
                        onChange={(e) => setSelectedOption(e.target.value)}
                        className="space-x-10"
                      />
                      <label htmlFor="option6">Sub Group</label>
                    </div>
                  </div>
                </div>
                <div className="w-full ">
                  <div className="flex flex-col">
                   <div className="flex gap-2">
                      <input
                        type="checkbox"
                        id="check"
                        value="Remarks"
                        onChange={(e) => setSelectedCheckBoxOption(e.target.value)}
                        className="space-x-10"
                      />
                      <label htmlFor="check">Remarks</label>
                    </div>
                  </div>
                </div>
                <div className="w-full ">one</div>
              </div>
              {/* button */}
              <div className="flex gap-2 justify-end mr-10 py-4">
                <button
                  onClick={() => { 
                  //  alert(selectedOption)
                    if(selectedOption === "Vendor"){
                     setLedgerDialog(true)
                     setAlertDialog(false);
                    }else if(selectedOption === "Product"){
                    setProductDialog(true);
                    setAlertDialog(false);
                    }else if(selectedOption === "Group"){
                    setCategoryDialog(true);
                    setAlertDialog(false);
                    }else if(selectedOption === "Sub Group"){
                    setSubCategoryDialog(true);
                    setAlertDialog(false);
                    }else{
                    handleSelectOption();
                    setAlertDialog(false);
                    }
                  }}
                  value=""
                  className="bg-blue-500 px-2 py-0.5 hover:bg-blue-600 text-white rounded" >
                  Ok
                </button>
                <button
                  onClick={() => {
                    setAlertDialog(false);
                  }}
                  value=""
                  className="bg-blue-500 px-2 py-0.5 hover:bg-blue-600  text-white rounded"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
          {/* ledger */}
          {
              ledgerDialog
              && <div className="fixed inset-0 bg-transparent bg-opacity-50 flex items-center justify-center  z-50">
                <div className="bg-white rounded shadow-xl w-full max-w-md">
                 <div className="flex flex-col">
                  <div className="flex justify-between items-center px-2 py-0.5 bg-gradient-to-r from-green-700  to-green-700 text-white">
                    <h2>Ledger</h2>
                    <MdClear  onClick={()=> setLedgerDialog(false)} className="cursor-pointer"/>
                  </div>
                  <div className="text-start px-2 py-2">
                    <input
                    placeholder="--ledger...."
                    className="focus:outline-none focus:bg-amber-200 border border-slate-200"
                    />
                    
                  </div>
                  <table className="  px-10">
                    <thead>
                      <tr className="bg-gray-100 text-left text-gray-600 px-2 py-5 font-bold text-sm">
                        <td className="w-[20px] text-center py-1 px-2">S.N</td>
                        <td className="w-[200px] text-start py-1 ">Name</td>
                        <td className="w-[200px] text-start py-1 ">Category</td>
                      </tr>
                    </thead>
                    <tbody className="px-3">
                      {
                        ledger.map((led,index)=>(
                          <tr onClick={() =>{
                            setLedgerId(led.LedgerId)
                            setLedgerDialog(false)
                            setAlertDialog(false);
                            }} key={led.LedgerId} className="hover:bg-green-100 transition-colors cursor-pointer   text-left font-medium border border-b-1 border-slate-200">
                            <td  className="w-[20px] text-center ">{index+1}</td>
                            <td className="w-[200px] text-start">{led.GlDesc}</td>
                            <td className="w-[200px] text-start">{led.GlCategory}</td>
                          </tr>
                        ))
                      }
                    </tbody>
                  </table>
                  
                 </div>
                </div>
              </div>
            }
             {/* product */}
          {
              productDialog
              && <div className="fixed inset-0 bg-transparent bg-opacity-50 flex items-center justify-center  z-50">
                <div className="bg-white rounded shadow-xl w-full max-w-md">
                 <div className="flex flex-col">
                  <div className="flex justify-between items-center px-2 py-0.5 bg-gradient-to-r from-green-700  to-green-700 text-white">
                    <h2>Product</h2>
                    <MdClear  onClick={()=> setProductDialog(false)} className="cursor-pointer"/>
                  </div>
                  <div className="text-start px-2 py-2">
                    <input
                    placeholder="--product...."
                    className="focus:outline-none focus:bg-amber-200 border border-slate-200"
                    />
                    
                  </div>
                  <table className="  px-10">
                    <thead>
                      <tr className="bg-gray-100 text-left text-gray-600 px-2 py-5 font-bold text-sm">
                        <td className="w-[20px] text-center py-1 px-2">S.N</td>
                        <td className="w-[200px] text-start py-1 ">Name</td>
                      
                      </tr>
                    </thead>
                    <tbody className="px-3">
                      {
                        product.map((pro,index)=>(
                          <tr onClick={() =>{
                            setProductId(pro.ProductId)
                            setProductDialog(false)
                            setAlertDialog(false);
                            }} key={pro.ProductId} className="hover:bg-green-100 transition-colors cursor-pointer   text-left font-medium border border-b-1 border-slate-200">
                            <td  className="w-[20px] text-center ">{index+1}</td>
                            <td className="w-[200px] text-start">{pro.ProductDesc}</td>
                            
                          </tr>
                        ))
                      }
                    </tbody>
                  </table>
                  
                 </div>
                </div>
              </div>
            }
            {/* category */}
          {
              categoryDialog
              && <div className="fixed inset-0 bg-transparent bg-opacity-50 flex items-center justify-center  z-50">
                <div className="bg-white rounded shadow-xl w-full max-w-md">
                 <div className="flex flex-col">
                  <div className="flex justify-between items-center px-2 py-0.5 bg-gradient-to-r from-green-700  to-green-700 text-white">
                    <h2>Category</h2>
                    <MdClear  onClick={()=> setCategoryDialog(false)} className="cursor-pointer"/>
                  </div>
                  <div className="text-start px-2 py-2">
                    <input
                    placeholder="--Category...."
                    className="focus:outline-none focus:bg-amber-200 border border-slate-200"
                    />
                    
                  </div>
                  <table className="  px-10">
                    <thead>
                      <tr className="bg-gray-100 text-left text-gray-600 px-2 py-5 font-bold text-sm">
                        <td className="w-[20px] text-center py-1 px-2">S.N</td>
                        <td className="w-[200px] text-start py-1 ">Name</td>
                      
                      </tr>
                    </thead>
                    <tbody className="px-3">
                      {
                        categories.map((category,index)=>(
                          <tr onClick={() =>{
                            setCategoryId(category.CategoryId)
                            setCategoryDialog(false)
                            setAlertDialog(false);
                            }} key={category.CategoryId} className="hover:bg-green-100 transition-colors cursor-pointer   text-left font-medium border border-b-1 border-slate-200">
                            <td  className="w-[20px] text-center ">{index+1}</td>
                            <td className="w-[200px] text-start">{category.CategoryDesc}</td>
                            
                          </tr>
                        ))
                      }
                    </tbody>
                  </table>
                  
                 </div>
                </div>
              </div>
            }
            {/* category */}
          {
              subCategoryDialog
              && <div className="fixed inset-0 bg-transparent bg-opacity-50 flex items-center justify-center  z-50">
                <div className="bg-white rounded shadow-xl w-full max-w-md">
                 <div className="flex flex-col">
                  <div className="flex justify-between items-center px-2 py-0.5 bg-gradient-to-r from-green-700  to-green-700 text-white">
                    <h2>Sub ategory</h2>
                    <MdClear  onClick={()=> setCategoryDialog(false)} className="cursor-pointer"/>
                  </div>
                  <div className="text-start px-2 py-2">
                    <input
                    placeholder="--sub category...."
                    className="focus:outline-none focus:bg-amber-200 border border-slate-200"
                    />
                    
                  </div>
                  <table className="  px-10">
                    <thead>
                      <tr className="bg-gray-100 text-left text-gray-600 px-2 py-5 font-bold text-sm">
                        <td className="w-[20px] text-center py-1 px-2">S.N</td>
                        <td className="w-[200px] text-start py-1 ">Name</td>
                      
                      </tr>
                    </thead>
                    <tbody className="px-3">
                      {
                        subcategories.map((subcategory,index)=>(
                          <tr onClick={() =>{
                            setSubCategoryId(subcategory.ProductSubGrpId)
                            setSubCategoryDialog(false)
                            setAlertDialog(false);
                            }} key={subcategory.ProductSubGrpId} className="hover:bg-green-100 transition-colors cursor-pointer   text-left font-medium border border-b-1 border-slate-200">
                            <td  className="w-[20px] text-center ">{index+1}</td>
                            <td className="w-[200px] text-start">{subcategory.ProductSubGrpDesc}</td>
                            
                          </tr>
                        ))
                      }
                    </tbody>
                  </table>
                  
                 </div>
                </div>
              </div>
            }
    </div>
  );
};
