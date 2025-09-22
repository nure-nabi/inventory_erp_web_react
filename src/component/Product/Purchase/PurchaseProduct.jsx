import { useEffect, useState } from "react";
import {
  BiCheck,
  BiCheckCircle,
  BiEdit,
  BiEditAlt,
  BiExit,
  BiSave,
  BiSearch,
  BiSolidEdit,
  BiSolidEditAlt,
} from "react-icons/bi";
import { apiRequest } from "../../../ApiHelper/apiCall";
import { MdAdd, MdClear, MdDeleteForever, MdEdit } from "react-icons/md";
import { IoShieldOutline } from "react-icons/io5";
import { FcNews } from "react-icons/fc";
import { GrClear } from "react-icons/gr";
import { CiWarning } from "react-icons/ci";

export const PurchaseProduct = () => {
  const [ledgerDialog, setLedgerDialog] = useState(false);
  const [productDialog, setProductDialog] = useState(false);
  const [godownDialog, setgodownDialog] = useState(false);
  const [unitDialog, setunitDialog] = useState(false);
  const [voucherDialog, setVoucherDialog] = useState(false);
  const [setlistLength, setSetlistLength] = useState(2);
  const [ledger, setLedger] = useState([]);
  const [ledgerId, setLedgerId] = useState({
    LedgerId: "",
    LedgerName: "",
  });
  //const [ledgerId, setLedgerId] = useState();
  const [id, setId] = useState();
  const [totalBalane, setTotalBalane] = useState(0.0);
  const [totalNetBalane, setTotalNetBalane] = useState(0.0);
  const [totalNetAmt, setTotalNetAmt] = useState(0.0);
  const [totalQty, setTotalQty] = useState(0.0);
  const [category, setCategory] = useState([]);
  const [categoryValue, setCategoryValue] = useState("");
  const [subCategory, setSubCategory] = useState([]);
  const [categoryId, setCategoryId] = useState(0);
  const [subcategoryId, setsubCategoryId] = useState(0);

  const [subCategoryValue, setSubCategoryValue] = useState("");
  const [vendarValue, setVendarValue] = useState("");
  const [remarks, setRemarks] = useState("");
  const [date, setDate] = useState("");

  const [godownList, setGodownList] = useState([]);
  const [unitList, setUnitList] = useState([]);
  const [productList, setproductList] = useState([]);
  const [voucherList, setVoucherList] = useState([]);
  const [voucherNo, setVoucherNo] = useState([]);
  const [getProductList, setGetProductList] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [ledgerValue, setLedgerValue] = useState("");
  const [alertShow, setalertShow] = useState(false);
  const [alertText, setAlertText] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [productSelected, setproductSelected] = useState();
  const [postDataStatus, setPostDataStatus] = useState("");
  const [bottonDisableNew, setBottonDisableNew] = useState(false);
  const [bottonDisableEdit, setBottonDisableEdit] = useState(false);
  const [bottonDisableDelete, setBottonDisableDelete] = useState(false);
  const [products, setProducts] = useState([
    {
      id: 1,
      Product: "",
      ProductId: "",
      ProductGrpId: "",
      ProductSubGrpId: "",
      SalesmanId: "",
      LedgerId: "",
      Godown: "",
      Unit: "",
      Qty: "",
      PurchaseRate: "",
      BasicAmount: "",
      NetAmount: "",
      PaymentType: "",
      Remarks: "",
      EnterBy: "",
      EnterDate: "",
      Gadget: "",
      PSGImg: "",
    },
    {
      id: 2,
      Product: "",
      ProductId: "",
      ProductGrpId: "",
      ProductSubGrpId: "",
      SalesmanId: "",
      LedgerId: "",
      Godown: "",
      Unit: "",
      Qty: "",
      PurchaseRate: "",
      BasicAmount: "",
      NetAmount: "",
      PaymentType: "",
      Remarks: "",
      EnterBy: "",
      EnterDate: "",
      Gadget: "",
      PSGImg: "",
    },
  ]);
 const getNewDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`; // ✅ format accepted by <input type="date">
  };
   useEffect(()=>{
   setDate(getNewDate())
  },[])
  // Function to return alert styles based on type
  const alertStyles = (alertType) => {
    switch (alertType) {
      case "primary":
        return "bg-blue-600 border-blue-700";
      case "secondary":
        return "bg-gray-600 border-gray-700";
      case "success":
        return "bg-green-700 border-green-700";
      case "danger":
        return "bg-red-600 border-red-700";
      case "warning":
        return "bg-yellow-600 border-yellow-700";
      case "info":
        return "bg-teal-600 border-teal-700";
      case "light":
        return "bg-gray-200 border-gray-300 text-gray-800";
      case "dark":
        return "bg-gray-900 border-gray-950";
      default:
        return "bg-yellow-600 border-yellow-700";
    }
  };

  // Function to return icon based on alert type
  const alertIcon = (alertType) => {
    switch (alertType) {
      case "primary":
        return "fa-circle-info";
      case "secondary":
        return "fa-circle";
      case "success":
        return <BiCheckCircle className="w-7 h-7"></BiCheckCircle>;
      case "danger":
        return <CiWarning className="w-7 h-7"></CiWarning>;
      case "warning":
        return "fa-triangle-exclamation";
      case "info":
        return "fa-circle-info";
      case "light":
        return "fa-circle";
      case "dark":
        return "fa-circle";
      default:
        return "fa-triangle-exclamation";
    }
  };

  const iconColors = {
    info: "text-blue-500",
    success: "text-green-500",
    warning: "text-yellow-500",
    error: "text-red-500",
  };

  const showAlert = (text) => {
    setalertShow(true);
    setAlertText(text);
    // Hide the alert after 3 seconds
    setTimeout(() => {
      setalertShow(false);
    }, 3000);
  };

  const handleCategoryId = (id) => {
    setCategoryId(id);
    for (let i = 0; i < products.length; i++) {
      handleInputChange(i + 1, "ProductGrpId", id);
    }
  };
  const handleSubCategoryId = (id) => {
    setsubCategoryId(id);
    for (let i = 0; i < products.length; i++) {
      handleInputChange(i + 1, "ProductSubGrpId", id);
    }
  };
  const handleDate = (id) => {
    setDate(id);
    for (let i = 0; i < products.length; i++) {
      handleInputChange(i + 1, "EnterDate", id);
    }
  };
  const handleRemarks = (id) => {
    setRemarks(id);
    for (let i = 0; i < products.length; i++) {
      handleInputChange(i + 1, "Remarks", id);
    }
  };

  const handleId = (id) => {
    setId(id);
    setProductDialog(!productDialog);
  };
  const handleGodownId = (id) => {
    setId(id);
    setgodownDialog(!godownDialog);
  };
  const handleUnitId = (id) => {
    setId(id);
    setunitDialog(!unitDialog);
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
      const subcategory = response.subcategory.map((subcat) => ({
        ProductSubGrpId: subcat.ProductSubGrpId,
        ProductSubGrpDesc: subcat.ProductSubGrpDesc,
        Status: subcat.Status,
        EnterDate: subcat.EnterDate,
        PSGImg: subcat.PSGImg,
      }));
      setSubCategory(subcategory);
    }
  };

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

  useEffect(() => {
    fetchGodown();
  }, []);

  useEffect(() => {
    fetchCategory();
  }, []);
  useEffect(() => {
    fetchSubCategory();
  }, []);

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

  useEffect(() => {
    fetchLedgerVendor();
  }, []);

  const onClickLedgetList = async (ledger) => {
    // alert(ledger.GlCategory)
    setLedgerValue(ledger);
    setLedgerId({
      LedgerId: ledger.LedgerId,
      LedgerName: ledger.GlDesc,
    });
    //alert(ledger.LedgerId)
    // setLedgerId(ledger.LedgerId)
    for (let i = 0; i < products.length; i++) {
      handleInputChange(i + 1, "LedgerId", ledger.LedgerId);
    }

    setLedgerDialog(false);
  };

  useEffect(() => {}, [ledgerValue]);

  // const onClickProductList = async(product) =>{
  //      // alert(ledger.GlCategory)
  //     setproductSelected(product)
  //     setProductDialog(false)
  //     }

  //     useEffect(() => {
  // }, [productSelected]);
  //getProduct
  const fetchProduct = async () => {
    const response = await apiRequest("/getProduct", false);
    if (response.success) {
      const product = response.data.map((product) => ({
        ProductId: product.ProductId,
        ProductDesc: product.ProductDesc,
        BuyRate: product.BuyRate,
        SalesRate: product.SalesRate,
        Status: product.Status,
        EnterDate: product.EnterDate,
        category: product.category.CategoryDesc,
        sub_category: product.sub_category.ProductSubGrpDesc,
      }));
      setproductList(product);
      console.log(product.length.toString());
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  //getVoucher
  const fetchVoucher = async () => {
    const response = await apiRequest("/getVoucher", false);
    if (response.success) {
      const voucher = response.data.map((voucherNo) => ({
        VoucherNo: voucherNo.VoucherNo,
      }));
      setVoucherList(voucher);
    }
  };

  useEffect(() => {
    fetchVoucher();
  }, []);

  const setValueBlank = () => {
    setVendarValue("");
    setCategoryValue("");
    setCategoryId("");
    setSubCategoryValue("");
    setsubCategoryId("");
    setLedgerId({
      LedgerId: "",
      LedgerName: "",
    });
    setLedgerValue("");
    setCategory([]);
    setSubCategory([]);
    fetchCategory();
    fetchSubCategory();
  };

  //getVoucher
  const fetchVoucherNo = async () => {
    const response = await apiRequest("/generateVoucherNumber", false);
    if (response.success) {
      setVoucherNo(response.VoucherNo);
      setInputValue(response.VoucherNo)
    }
    setProducts([]);

    setProducts([
      {
        id: 1,
        Product: "",
        ProductId: "",
        ProductGrpId: "",
        ProductSubGrpId: "",
        SalesmanId: "",
        LedgerId: "",
        Godown: "",
        Unit: "",
        Qty: "",
        PurchaseRate: "",
        BasicAmount: "",
        NetAmount: "",
        PaymentType: "",
        Remarks: "",
        EnterBy: "",
        EnterDate: "",
        Gadget: "",
        PSGImg: "",
      },
    ]);
    setValueBlank();
  };

  useEffect(() => {
    // fetchVoucherNo();
  }, []);
  // Add this useEffect to your component
  useEffect(() => {
    const calculateTotal = () => {
      const total = products.reduce((sum, product) => {
        return sum + (parseFloat(product.BasicAmount) || 0);
      }, 0);
      setTotalBalane(total);
    };

    calculateTotal();
  }, [products]); // This will run whenever products change

  // Add this useEffect to your component
  useEffect(() => {
    const calculateTotal = () => {
      const total = products.reduce((sum, product) => {
        return sum + (parseFloat(product.Qty) || 0);
      }, 0);
      setTotalQty(total);
    };

    calculateTotal();
  }, [products]); // This will run whenever products change

  // Add netBalance
  useEffect(() => {
    const calculateTotal = () => {
      const total = products.reduce((sum, product) => {
        return sum + (parseFloat(product.NetAmount) || 0);
      }, 0);
      setTotalNetBalane(total);
    };

    calculateTotal();
  }, [products]); // This will run whenever products change

  // Handle input changes for product fields
  const handleInputChange = (id, field, value) => {
    setProducts((prevProducts) =>
      prevProducts.map((product) =>
        product.id === id ? { ...product, [field]: value } : product
      )
    );

    let amt = totalBalane + totalQty;
    setTotalNetBalane(amt);
    setProductDialog(false);
    setgodownDialog(false);
    setunitDialog(false);
  };

  // Update the number of product input groups
  const updateSetlistLength = (newLength) => {
    const newLengthNum = Math.max(1, parseInt(newLength) || 1);
    setSetlistLength(newLengthNum);

    if (newLengthNum > products.length) {
      // Add empty product objects
      const newProducts = [...products];
      for (let i = products.length; i < newLengthNum; i++) {
        newProducts.push({
          id: Date.now() + i,
          Product: "",
          ProductId: "1",
          ProductGrpId: "3",
          ProductSubGrpId: "2",
          SalesmanId: "1",
          LedgerId: "81",
          Godown: "",
          Unit: "",
          Qty: "",
          PurchaseRate: "",
          BasicAmount: "",
          NetAmount: "",
          PaymentType: "",
          Remarks: "",
          EnterBy: "",
          EnterDate: "",
          Gadget: "",
          PSGImg: "",
        });
      }
      setProducts(newProducts);
    } else {
      // Remove extra product objects
      setProducts(products.slice(0, newLengthNum));
    }
  };

  const getCurrentDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}/${month}/${day}`;
    // return `${day}/${month}/${year}`;
  };
  const handleKeyProduct = (e) => {
   setProductDialog(!productDialog);
  };
  const handleKeyVendor = (e) => {
   setVendarValue("");
   setLedgerDialog(!ledgerDialog);
  };
  const handleKeyVoucher = (e) => {
   setVoucherDialog(!voucherDialog);
  };
  //  setDate(getCurrentDate())
  const requestData = {
    products: products,
  };

  const [errors, setErrors] = useState({});

  const validateProduct = () => {
    alert(products[0].Product);
    // products.forEach((product, index) =>{
    if (products[0].Product == "") {
      return setErrors("Product name is required");
    }

    // })

    // if (!product.Qty || isNaN(product.Qty) || product.Qty <= 0) {
    //   newErrors[`qty-${index}`] = "Valid quantity is required";
    // }
    // if (!product.PurchaseRate || isNaN(product.PurchaseRate) || product.PurchaseRate <= 0) {
    //   newErrors[`purchaseRate-${index}`] = "Valid purchase rate is required";
    // }
  };

  // const validateAllProducts = () => {
  //   const allErrors = {};

  //   products.forEach((product, index) => {
  //     const productErrors = validateProduct(product, index);
  //     Object.assign(allErrors, productErrors);
  //   });

  //   setErrors(allErrors);
  //   return Object.keys(allErrors).length === 0;
  // };

  // Handle form submission
  const handleSubmit = async (e) => {
    if (postDataStatus == "New") {
      e.preventDefault();
      if (ledgerId.LedgerId == "") {
        return alert("Please fill ledger");
      } else if (categoryId == "") {
        return alert("Please fill  category");
      } else if (subcategoryId == "") {
        return alert("Please fill subCategory");
      } else if (date == "") {
        return alert("Please fill date");
      }

      if (products[0].Product == "") {
        return alert("Product name required");
      }

      const loadPurchaseMasterData = {
        VoucherNo: voucherNo,
        VDate: date,
        VTime: date,
        DueDate: date,
        LedgerId: ledgerId.LedgerId.toString(),
        PartyName: ledgerId.LedgerName,
        CurrencyRate: "10.0",
        BasicAmount: totalBalane,
        NetAmount: totalNetAmt,
        PaymentType: "Cash",
        Remarks: remarks,
        EnterBy: "Nure",
        EnterDate: "",
        Gadget: "PC",
        IsBillCancel: "No",
        PGImg: "no",
      };
      //save purchase master
      const response = await apiRequest("/storePurchaseMaster", false, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loadPurchaseMasterData),
      });

      if (response.success) {
        const response2 = await apiRequest(
          `/storePurchaseDetails2/${response.VoucherNo}`,
          false,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(requestData),
          }
        );

        if (response2.success) {
          fetchVoucherNo();
          fetchVoucher();
          fetchLedgerVendor();
          setProducts([]);
          setProducts([
            {
              id: 1,
              Product: "",
              ProductId: "",
              ProductGrpId: "",
              ProductSubGrpId: "",
              SalesmanId: "",
              LedgerId: "",
              Godown: "",
              Unit: "",
              Qty: "",
              PurchaseRate: "",
              BasicAmount: "",
              NetAmount: "",
              PaymentType: "",
              Remarks: "",
              EnterBy: "",
              EnterDate: "",
              Gadget: "",
              PSGImg: "",
            },
          ]);
          setProducts([]);
          fetchVoucher();
          setInputValue("");
          setPostDataStatus("");
          setVendarValue("");
          setVendarValue("");
          setCategoryValue("");
          setCategoryId("");
          setSubCategoryValue("");
          setsubCategoryId("");
          setLedgerId({
            LedgerId: "",
            LedgerName: "",
          });
          setVoucherNo("");
          setInputValue("");
          setBottonDisableNew(false);
          setBottonDisableEdit(false);
          setBottonDisableDelete(false);
          setRemarks("");
          //showAlert("Your data has been successfully saved")
          setStatusMsg("success");
          alert(response2.message);
        } else {
          showAlert("Your data has not been successfully saved");
          setStatusMsg("danger");
          // alert(response2.message)
        }
      } else {
        //showAlert("Your data has not been successfully saved")
        setStatusMsg("danger");
        alert(response.message);
      }
    } else if (postDataStatus == "Edit" || postDataStatus == "EditValue") {
      // alert(postDataStatus)
      e.preventDefault();
      if (ledgerId.LedgerId == "") {
        return alert("Please fill ledger");
      } else if (categoryId == "") {
        return alert("Please fill  category");
      } else if (subcategoryId == "") {
        return alert("Please fill subCategory");
      }

      if (products[0].Product == "") {
        return alert("Product name required");
      }

      const loadPurchaseMasterData = {
        VoucherNo: inputValue,
        VDate: getCurrentDate(),
        VTime: getCurrentDate(),
        DueDate: getCurrentDate(),
        LedgerId: ledgerId.LedgerId.toString(),
        PartyName: ledgerId.LedgerName,
        CurrencyRate: "10.0",
        BasicAmount: totalBalane,
        NetAmount: totalNetAmt,
        PaymentType: "Cash",
        Remarks: remarks ?? "N/A",
        EnterBy: "Nure",
        EnterDate: "",
        Gadget: "PC",
        IsBillCancel: "No",
        PGImg: "no",
      };

      //alert(JSON.stringify(loadPurchaseMasterData))
      //save purchase master
      const response = await apiRequest("/updatePurchaseMaster", false, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loadPurchaseMasterData),
      });

      if (response.success) {
        const response2 = await apiRequest(
          `/updatePurchaseInvoiceDetails/${response.VoucherNo}`,
          false,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(requestData),
          }
        );

        if (response2.success) {
          fetchVoucherNo();
          fetchVoucher();
          fetchLedgerVendor();
          setProducts([]);
          setProducts([
            {
              id: 1,
              Product: "",
              ProductId: "",
              ProductGrpId: "",
              ProductSubGrpId: "",
              SalesmanId: "",
              LedgerId: "",
              Godown: "",
              Unit: "",
              Qty: "",
              PurchaseRate: "",
              BasicAmount: "",
              NetAmount: "",
              PaymentType: "",
              Remarks: "",
              EnterBy: "",
              EnterDate: "",
              Gadget: "",
              PSGImg: "",
            },
          ]);
          setProducts([]);
          fetchVoucher();
          setInputValue("");
          setPostDataStatus("");
          setVendarValue("");
          setVendarValue("");
          setCategoryValue("");
          setCategoryId("");
          setSubCategoryValue("");
          setsubCategoryId("");
          setLedgerId({
            LedgerId: "",
            LedgerName: "",
          });
          setVoucherNo("");
          setInputValue("");
          setBottonDisableNew(false);
          setBottonDisableEdit(false);
          setBottonDisableDelete(false);
          setRemarks("");
          showAlert("Your data has been successfully updated");
          setStatusMsg("success");
          // alert(response2.message)
        } else {
          setStatusMsg("danger");
          // alert(response2.message)
        }
      } else {
        setStatusMsg("danger");
        // alert(response.message)
      }
    } else if (postDataStatus == "Delete" || postDataStatus == "DeleteValue") {
      e.preventDefault();
      const response = await apiRequest(
        `/deletePurchaseInvoiceDetails/${inputValue}`,
        false,
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
        }
      );
      if (response.success) {
        const responseVoucher = await apiRequest(
          `/deletePurchaseInvoiceMaster/${inputValue}`,
          false,
          {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
          }
        );
        if (responseVoucher.success) {
          setProducts([]);
          fetchVoucher();
          setInputValue("");
          setPostDataStatus("");
          setVendarValue("");
          setCategoryValue("");
          setCategoryId("");
          setSubCategoryValue("");
          setsubCategoryId("");
          setLedgerId({
            LedgerId: "",
            LedgerName: "",
          });
          setVoucherNo("");
          setInputValue("");
          setBottonDisableNew(false);
          setBottonDisableEdit(false);
          setBottonDisableDelete(false);
          showAlert("Your data has been successfully deleted");
          setStatusMsg("success");
        } else {
          setStatusMsg("danger");
          //  alert(responseVoucher.message)
        }
      } else {
        setStatusMsg("danger");
        // alert(response.message)
      }
    }
  };


  //getProductByVoucherNo
  const onVoucherChange = async (voucher) => {
    setInputValue(voucher);
    setVoucherNo(voucher)
    setVoucherDialog(false);
    // Clear products first
    setProducts([]);
    const responseMaster = await apiRequest(
      `/getPurchaseInvoiceMasterByVoucherNo/${voucher}`,
      false
    );

    if (responseMaster.success) {
      const masterVaoucher = responseMaster.data.map((voucher) => ({
        VoucherNo: voucher.VoucherNo,
        VDate: voucher.VDate,
        Remarks: voucher.Remarks,
      }));

      setRemarks(masterVaoucher[0].Remarks);
      setDate(masterVaoucher[0].VDate);
    }
    const response = await apiRequest(
      `/getProductByVoucherNo/${voucher}`,
      false
    );

    if (response.success) {
      const product = response.data.map((pro) => ({
        id: pro.id,
        VoucherNo: pro.VoucherNo,
        ProductId: pro.ProductId,
        ProductGrpId: pro.ProductGrpId,
        ProductSubGrpId: pro.ProductSubGrpId,
        SalesmanId: pro.SalesmanId,
        LedgerId: pro.LedgerId,
        Godown: pro.Godown,
        Unit: pro.Unit,
        Qty: pro.Qty,
        PurchaseRate: pro.PurchaseRate,
        BasicAmount: pro.BasicAmount,
        NetAmount: pro.NetAmount,
        PaymentType: pro.PaymentType,
        Remarks: pro.Remarks,
        EnterBy: pro.EnterBy,
        EnterDate: pro.EnterDate,
        Gadget: pro.Gadget,
        PSGImg: pro.PSGImg,
        ProductDesc: pro.product.ProductDesc,
        CategoryDesc: pro.category.CategoryDesc,
        CategoryId: pro.category.CategoryId,
        ProductSubGrpDesc: pro.sub_category.ProductSubGrpDesc,
        ProductSubGrpId: pro.sub_category.ProductSubGrpId,
        GlCategory: pro.ledger.GlCategory,
        LedgerId: pro.ledger.LedgerId,
        GlDesc: pro.ledger.GlDesc,
      }));

      setCategoryValue(product[0].CategoryDesc);
      setSubCategoryValue(product[0].ProductSubGrpDesc);
      setVendarValue(product[0].GlCategory);

      setCategoryId(product[0].CategoryId);
      setsubCategoryId(product[0].CategoryId);
      setLedgerId({
        LedgerId: product[0].LedgerId,
        LedgerName: product[0].GlDesc,
      });

      // setGetProductList(product[0].product);
      // alert(getProductList.length.toString())
      // Create the products array from the mapped data
      const newProducts = product.map((item, index) => ({
        id: item.id,
        Product: item.ProductDesc,
        ProductId: item.ProductId,
        ProductGrpId: item.ProductGrpId,
        ProductSubGrpId: item.ProductSubGrpId,
        SalesmanId: item.SalesmanId,
        LedgerId: item.LedgerId,
        Godown: item.Godown,
        Unit: item.Unit,
        Qty: item.Qty,
        PurchaseRate: item.PurchaseRate,
        BasicAmount: item.BasicAmount,
        NetAmount: item.NetAmount,
        PaymentType: item.PaymentType,
        Remarks: item.Remarks,
        EnterBy: item.EnterBy,
        EnterDate: item.EnterDate,
        Gadget: item.Gadget,
        PSGImg: item.PSGImg,
      }));

      setProducts(newProducts);
    }
  };

  const pInvoice = "Purchase Invoice";

  return (
    <>
      <div className=" p-6 bg-white rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-2">
            <button
              disabled={bottonDisableNew}
              onClick={() => {
                setBottonDisableEdit(true);
                setBottonDisableDelete(true);
                fetchVoucherNo();
                setInputValue("");
                setPostDataStatus("New");
                setValueBlank();
                setRemarks("");
                setalertShow(false);
              }}
              className={`focus:outline-none  px-5 py-1  border border-slate-300 text-slate-500 ${
                bottonDisableNew
                  ? ""
                  : "hover:bg-green-500 hover:text-white transition-transform duration-300 transform hover:scale-110 rounded "
              }  flex items-center gap-2 ${
                postDataStatus == "New" ? "bg-green-500 text-white" : ""
              }`}
            >
              <span>
                <MdAdd></MdAdd>
              </span>
              New
            </button>
            <button
              disabled={bottonDisableEdit}
              onClick={() => {
                setBottonDisableNew(true);
                setBottonDisableDelete(true);
                setVoucherNo("");
                setValueBlank();
                setVoucherNo("");
                setInputValue("")
                setPostDataStatus("Edit");
              }}
              className={`focus:outline-none  px-5 py-1  border border-slate-300 text-slate-500 ${
                bottonDisableEdit
                  ? ""
                  : "hover:bg-yellow-500 hover:text-white transition-transform duration-300 transform hover:scale-110 rounded "
              } flex items-center gap-2 ${
                postDataStatus == "Edit"
                  ? "bg-yellow-500 text-white"
                  : postDataStatus == "EditValue"
                  ? "bg-yellow-500 text-white"
                  : ""
              }`}
            >
              <span>
                <MdEdit></MdEdit>
              </span>
              Edit
            </button>
            <button
              disabled={bottonDisableDelete}
              onClick={() => {
                setBottonDisableNew(true);
                setBottonDisableEdit(true);
                setVoucherNo("");
                setValueBlank();
                setPostDataStatus("Delete");
              }}
              className={`focus:outline-none  px-5 py-1  border border-slate-300 text-slate-500 ${
                bottonDisableDelete
                  ? ""
                  : "hover:bg-red-500 hover:text-white transition-transform duration-300 transform hover:scale-110 rounded "
              } flex items-center gap-2 ${
                postDataStatus == "Delete"
                  ? "bg-red-500 text-white"
                  : postDataStatus == "DeleteValue"
                  ? "bg-red-500 text-white"
                  : ""
              }`}
            >
              <span>
                <MdClear></MdClear>
              </span>
              Delete
            </button>
          </div>
          <div className="flex justify-center items-center  gap-3">
            <h1 className="text-2xl font-bold  text-green-800 ">
              {pInvoice.toUpperCase()}
            </h1>
            <div className="bg-green-400 rounded-sm px-2 text-white">
              {postDataStatus.replace("Value", "") ?? "f"}
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-gray-600">Setlist Length:</label>
            <input
              type="number"
              min="1"
              max="10"
              value={setlistLength}
              onChange={(e) => updateSetlistLength(e.target.value)}
              className="w-16 border rounded-md px-2 py-1"
            />
          </div>
        </div>
        {/* alert */}
        {alertShow ? (
          <div
            className={`flex text-white justify-between items-center p-5 ${alertStyles(
              statusMsg
            )}`}
          >
            <h2>{alertText}</h2>
            {alertIcon(statusMsg)}
          </div>
        ) : (
          ""
        )}

        <form onSubmit={handleSubmit}>
          <div
            className={`space-y-4 mb-6 ${
              postDataStatus == "New"
                ? ""
                : postDataStatus == "Edit"
                ? "pointer-events-auto"
                : postDataStatus == "EditValue"
                ? "pointer-events-auto"
                : postDataStatus == "Delete"
                ? "pointer-events-auto"
                : "pointer-events-none opacity-50"
            }`}
          >
            <div className="flex border border-slate-200 p-5 bg-blue-100 gap-5">
              <div className="grid grid-cols-3 gap-2">
                <div className="p-2 bg-blue-50 border border-slate-200 ">
                  <div className="flex flex-col">
                    <div className="flex items-center justify-start">
                      <label className="text-sm">Voucher No</label>
                      <input
                      readOnly
                      autoFocus
                       onKeyDown={postDataStatus != "New" ? handleKeyVoucher:""}
                        value={voucherNo != "" ? voucherNo : inputValue}
                        //  onChange={(e)=>onVoucherChange(e.target.inputValue)}
                        onClick={() => {
                          if (postDataStatus != "New") {
                            setVoucherDialog(!voucherDialog);
                          }
                        }}
                        className={`focus:outline-none input-focus bg-slate-200  focus:bg-amber-200 ml-2 px-2 w-full  ${
                          inputValue == "" ? "border border-red-400" :voucherNo == "" ? "border border-red-400" : ""
                        } ${
                          postDataStatus == "Edit" ? "pointer-events-auto" : ""
                        }`}
                      />
                      <span className="border-t-1 border-b-1 border-r-1 border-slate-200 rounded-bl-sm rounded-tl-sm bg-slate-100 px-2 py-1">
                        <BiSearch
                          onClick={() => {
                            if (postDataStatus != "New") {
                              setVoucherDialog(!voucherDialog);
                            }
                          }}
                          // onClick={()=>{ setLedgerDialog(!ledgerDialog)}  }
                          className="cursor-pointer"
                        />
                      </span>
                    </div>
                    <div className="flex mt-2">
                      <div className="flex  items-center ">
                        <label>Date</label>
                        <input
                          value={date}
                          type="date"
                          onChange={(e) => handleDate(e.target.value)}
                          className="focus:outline-none bg-slate-200  focus:bg-amber-200 ml-6 px-2"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-2 bg-blue-50 border border-slate-200 ">
                  <div className="flex flex-col">
                    <div className="flex items-center justify-start">
                      <label className="text-sm">Vendor</label>
                      <input
                      onKeyDown={handleKeyVendor}
                        value={
                          vendarValue != ""
                            ? vendarValue
                            : ledgerValue?.GlCategory ?? ""
                        }
                        onClick={() => {
                          setVendarValue("");
                          setLedgerDialog(!ledgerDialog);
                        }}
                        className={`focus:outline-none bg-slate-200  focus:bg-amber-200 ml-2 px-2 w-full ${
                          ledgerId.LedgerId == "f" ? "border border-red-400" : ""
                        }`}
                      />
                      <span className="border-t-1 border-b-1 border-r-1 border-slate-200 rounded-bl-sm rounded-tl-sm bg-slate-100 px-2 py-1">
                        <BiSearch
                          onClick={() => {
                            setLedgerDialog(!ledgerDialog);
                          }}
                          className="cursor-pointer"
                        />
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-2 bg-blue-50 border border-slate-200 ">
                  <div className="flex flex-col">
                    <div className="flex items-center justify-start">
                      <label className="text-sm mr-2">Group</label>

                      <select
                        onChange={(e) => handleCategoryId(e.target.value)}
                        className="focus:outline-none
                  focus:border-blue-400 focus:border-2 w-full bg-slate-200 px-3 py-1"
                      >
                        <option>
                          {categoryValue != "" ? categoryValue : "Select Group"}
                        </option>
                        {category.map((cat, index) => (
                          <option key={index} value={cat.CategoryId}>
                            {cat.CategoryDesc}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex mt-2">
                      <div className="flex  items-center ">
                        <label>Sub Group</label>
                        <select
                          onChange={(e) => handleSubCategoryId(e.target.value)}
                          className="focus:outline-none
                  focus:border-blue-400 focus:border-2 w-full bg-slate-200 px-3 py-1"
                        >
                          <option>
                            {subCategoryValue != ""
                              ? subCategoryValue
                              : "Select Sub Group"}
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
              </div>
            </div>

            <table className="w-full table-fixed rounded-lg overflow-hidden">
              <thead>
                <tr>
                  <th className="w-[20px]">S.N</th>
                  <th className="w-[190px]  px-2 text-start">Particular</th>
                  <th className="w-[99px]  text-start">Godown</th>
                  <th className="w-[99px]">AltQty</th>
                  <th className="w-[70px]">Qty</th>
                  <th className="w-[100px]">Rate</th>
                  <th className="w-[100px]">Net Amt</th>
                </tr>
              </thead>
              <tbody className=" border-2 border-slate-300">
                {products.map((item, index) => (
                  <tr key={index} className="m-3 border border-b-amber-50">
                    <td className="w-[20px]">{index + 1}</td>
                    <td className="flex  " key={item.id}>
                      <input
                        type="text"
                        readOnly
                        onKeyDown={handleKeyProduct}
                        value={item.Product}
                        onClick={() => {
                          handleId(item.id);
                        }}
                        onChange={(e) =>
                          handleInputChange(item.id, "Product", e.target.value)
                        }
                        className="focus:outline-none focus:bg-amber-200  border  border-slate-200 px-3 py-1 w-full"
                      />
                      <span className="border-t-1 border-b-1 border-r-1 border-slate-200 rounded-bl-sm rounded-tl-sm bg-slate-100 px-2 py-1">
                        <BiSearch
                          onClick={() => {
                            handleId(item.id);
                          }}
                          className="cursor-pointer"
                        />
                      </span>
                    </td>
                    <td className=" " key={item.id}>
                      <div className="flex">
                        <input
                          type="text"
                          placeholder="Godown"
                          value={item.Godown}
                          onClick={() => {
                            handleGodownId(item.id);
                          }}
                          onChange={(e) =>
                            handleInputChange(item.id, "Godown", e.target.value)
                          }
                          className="focus:outline-none focus:bg-amber-200  border  border-slate-200 px-3 py-1 w-[100px]"
                        />
                        <span className="border-t-1 border-b-1 border-r-1 border-slate-200 rounded-bl-sm rounded-tl-sm bg-slate-100 px-2 py-1">
                          <BiSearch
                            onClick={() => {
                              handleGodownId(item.id);
                            }}
                            className="cursor-pointer"
                          />
                        </span>
                      </div>
                    </td>
                    <td className="flex " key={item.id}>
                      <input
                        type="text"
                        placeholder="Unit"
                        value={item.Unit}
                        onClick={() => {
                          handleUnitId(item.id);
                        }}
                        onChange={(e) =>
                          handleInputChange(item.id, "Unit", e.target.value)
                        }
                        className="focus:outline-none focus:bg-amber-200  border  border-slate-200 px-3 py-1 w-[100px]"
                      />
                      <span className="border-t-1 border-b-1 border-r-1 border-slate-200 rounded-bl-sm rounded-tl-sm bg-slate-100 px-2 py-1">
                        <BiSearch
                          onClick={() => {
                            handleUnitId(item.id);
                          }}
                          className="cursor-pointer"
                        />
                      </span>
                    </td>
                    <td className="w-[70px] ml-3" key={item.id}>
                      <input
                        type="number"
                        placeholder="Qty"
                        value={item.Qty}
                        onChange={(e) => {
                          let netAmt = e.target.value * item.BasicAmount;
                          handleInputChange(item.id, "Qty", e.target.value);
                          handleInputChange(item.id, "NetAmount", netAmt);
                        }}
                        className="focus:outline-none focus:bg-amber-200  border  border-slate-200 px-3 py-1 w-full text-right bg-gray-200"
                      />
                    </td>
                    <td className="w-[100px]" key={item.id}>
                      <input
                        type="number"
                        placeholder="BasicAmt"
                        value={item.BasicAmount}
                        onChange={(e) => {
                          let netAmt = e.target.value * item.Qty;
                          handleInputChange(item.id, "NetAmount", netAmt);
                          handleInputChange(
                            item.id,
                            "BasicAmount",
                            e.target.value
                          );
                        }}
                        className="focus:outline-none focus:bg-amber-200  border  border-slate-200 px-3 py-1 w-full text-right "
                      />
                    </td>
                    <td className="w-[100px] ml-2" key={item.id}>
                      <input
                        type="number"
                        placeholder="NetAmt"
                        value={item.NetAmount}
                        // onChange={(e) => handleInputChange(item.id, 'netAmt', e.target.value)}
                        className="focus:outline-none focus:bg-amber-200  border  border-slate-200 px-3 py-1 w-full text-right bg-gray-200"
                      />
                    </td>
                  </tr>
                ))}
                <tr className="m-3 border border-b-amber-50">
                  <td className="w-[20px]"></td>
                  <td className="flex w-[297px]"></td>
                  <td className="w-[80px]"></td>
                  <td className="w-[100px]">Total</td>
                  <td className="w-[70px] ml-3">
                    <input
                      type="text"
                      readOnly
                      placeholder="Qty"
                      value={totalQty}
                      className="focus:outline-none focus:bg-amber-200  border  border-slate-200 px-3 py-1 w-full text-right bg-gray-200"
                    />
                  </td>
                  <td className="w-[100px]">
                    <input
                      type="text"
                      readOnly
                      placeholder="BasicAmt"
                      value={totalBalane}
                      className="focus:outline-none focus:bg-amber-200  border  border-slate-200 px-3 py-1 w-full text-right "
                    />
                  </td>
                  <td className="w-[100px] ml-2">
                    <input
                      type="text"
                      readOnly
                      placeholder="NetAmt"
                      value={totalNetBalane}
                      // onChange={(e) => handleInputChange(item.id, 'netAmt', e.target.value)}
                      className="focus:outline-none focus:bg-amber-200  border  border-slate-200 px-3 py-1 w-full text-right bg-gray-200"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="flex justify-end gap-5 mb-2">
            <label>Total Amount</label>
            <input
              type="text"
              readOnly
              value={totalNetBalane}
              // onChange={(e) => handleInputChange(item.id, 'netAmt', e.target.value)}
              className="focus:outline-none focus:bg-amber-200  border  border-slate-200 px-3 py-1 bg-green-800 text-left text-white text-sm"
            />
          </div>
          <div
            className={`flex items-center ${
              postDataStatus == "New"
                ? ""
                : postDataStatus == "Edit"
                ? "pointer-events-auto"
                : postDataStatus == "EditValue"
                ? "pointer-events-auto"
                : "pointer-events-none"
            }`}
          >
            <span
              className="border border-slate-300 bg-gray-100
        px-2 py-2"
            >
              <BiEditAlt />
            </span>
            <input
              type="text"
              value={remarks}
              onChange={(e) => {
                handleRemarks(e.target.value);
              }}
              placeholder="Remarks...."
              className="w-full focus:outline-none border border-slate-300 bg-gray-100
        px-2 py-1"
            />
          </div>
          <div
            className={`mt-6 flex justify-end gap-10 text-center items-center
          ${
            postDataStatus == "New"
              ? ""
              : postDataStatus == "EditValue"
              ? "pointer-events-auto"
              : postDataStatus == "Edit"
              ? "pointer-events-auto"
              : postDataStatus == "Delete"
              ? "pointer-events-auto"
              : postDataStatus == "DeleteValue"
              ? "pointer-events-auto"
              : "pointer-events-none"
          }`}
          >
            <div
              onClick={() => {
                setPostDataStatus("");
                setBottonDisableNew(false);
                setBottonDisableEdit(false);
                setBottonDisableDelete(false);
                setProducts([]);
                setVendarValue("");
                setCategoryValue("");
                setCategoryId("");
                setSubCategoryValue("");
                setsubCategoryId("");
                setLedgerId({
                  LedgerId: "",
                  LedgerName: "",
                });
                setVoucherNo("");
                setInputValue("");
              }}
              className="flex items-center justify-center gap-2 bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-md transition-colors duration-200 cursor-pointer"
            >
              <span className="text-center items-center justify-center">
                <BiExit />
              </span>{" "}
              Cancel
            </div>
            <button
              type="submit"
              className={`flex items-center justify-center text-center bg-gray-400  text-white px-6 py-2 gap-2 rounded-md transition-colors duration-200 cursor-pointer ${
                postDataStatus == "New"
                  ? "bg-green-400 hover:bg-green-800"
                  : postDataStatus == "Edit"
                  ? "bg-yellow-500 hover:bg-yellow-600"
                  : postDataStatus == "EditValue"
                  ? "bg-yellow-500 hover:bg-yellow-600"
                  : postDataStatus == "Delete"
                  ? "bg-red-400 hover:bg-red-800"
                  : ""
              }`}
            >
              <span className="text-center items-center justify-center">
                <BiSave />
              </span>{" "}
              Save
            </button>
          </div>
        </form>

        <div className="mt-8 p-4 bg-gray-100 rounded-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            Current Field Values:
          </h3>
          <pre
            id="outputValues"
            className="bg-white p-4 rounded border text-sm overflow-auto"
          >
            {JSON.stringify(products, null, 2)}
          </pre>
        </div>
      </div>

      {/* ledger */}
      {ledgerDialog && (
        <div className="fixed inset-0 bg-transparent bg-opacity-50 flex items-center justify-center  z-50">
          <div className="bg-white rounded shadow-xl w-full max-w-md">
            <div className="flex flex-col">
              <div className="flex justify-between items-center px-2 py-0.5 bg-gradient-to-r from-green-500 to-indigo-50 ">
                <h2>Ledger List</h2>
                <MdClear
                  onClick={() => setLedgerDialog(false)}
                  className="cursor-pointer"
                />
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
                  {ledger.map((led, index) => (
                    <tr
                    key={index}
                      onClick={() => {
                        onClickLedgetList(led);
                      }}
                     
                      className="hover:bg-green-100 transition-colors cursor-pointer   text-left font-medium border border-b-1 border-slate-200"
                    >
                      <td className="w-[20px] text-center ">{index + 1}</td>
                      <td className="w-[200px] text-start">{led.GlDesc}</td>
                      <td className="w-[200px] text-start">{led.GlCategory}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      {/* product */}
      {productDialog && (
        <div className="fixed inset-0 bg-transparent bg-opacity-50 flex items-center justify-center  z-50">
          <div className="bg-white rounded shadow-xl w-full max-w-md ">
            <div className="flex flex-col pb-4 ">
              <div className="flex justify-between items-center px-2 py-0.5 bg-gradient-to-r from-green-500 to-indigo-50 ">
                <h2>Product List</h2>
                <MdClear
                  onClick={() => setProductDialog(false)}
                  className="cursor-pointer"
                />
              </div>
              <div className="text-start px-2 py-2">
                <input
                  placeholder="--Product...."
                  className="focus:outline-none focus:bg-amber-200 border border-slate-200"
                />
              </div>
              <table className="px-10 py-2">
                <thead>
                  <tr className="bg-gray-100 text-left text-gray-600 px-2 py-5 font-bold text-sm">
                    <td className="w-[30px] text-center py-1 ">S.N</td>
                    <td className="w-[400px] text-start py-1">Product</td>
                    <td className="w-[100px] text-start py-1">Group</td>
                    <td className="w-[150px] text-start py-1">Sub Group</td>
                    <td className="w-[150px] text-start py-1">Buy Rate</td>
                    <td className="w-[150px] text-start py-1">Sales Rate</td>
                  </tr>
                </thead>
                <tbody className="px-3">
                  {productList.map((pro, index) => (
                    <tr
                    key={index}
                      //onClick={() =>onClickProductList(pro)} key={pro.ProductId}
                      onClick={(e) => {
                        let netAmt = 1 * pro.SalesRate;
                        handleInputChange(id, "Product", pro.ProductDesc);
                        handleInputChange(id, "ProductId", pro.ProductId);
                        handleInputChange(id, "SalesmanId", 1);
                        handleInputChange(id, "LedgerId", ledgerId.LedgerId);
                        handleInputChange(
                          id,
                          "Godown",
                          pro.Godown ?? "No Godown"
                        );
                        handleInputChange(id, "Unit", pro.Unit ?? "No Unit");
                        handleInputChange(id, "Qty", 1);
                        handleInputChange(id, "PurchaseRate", pro.BuyRate);
                        handleInputChange(id, "BasicAmount", pro.SalesRate);
                        handleInputChange(id, "NetAmount", netAmt);
                        handleInputChange(id, "ProductGrpId", categoryId);
                        handleInputChange(id, "ProductSubGrpId", subcategoryId);
                        handleInputChange(id, "PaymentType", "Cash");
                        handleInputChange(id, "Remarks", remarks ?? "N/A");
                        handleInputChange(id, "EnterBy", "Nure");
                        handleInputChange(id, "EnterDate", date);
                        handleInputChange(id, "Gadget", "Pc");
                        handleInputChange(id, "PSGImg", "No");
                      }}
                      className="hover:bg-green-100 transition-colors cursor-pointer   text-left font-medium border border-b-1 border-slate-200"
                    >
                      <td className="text-center">{index + 1}</td>
                      <td className="text-start border border-r-red-900">
                        {pro.ProductDesc}
                      </td>
                      <td className=" text-start border-r-red-900">
                        {pro.category}
                      </td>
                      <td className=" text-start">{pro.sub_category}</td>
                      <td className=" text-end">{pro.BuyRate}</td>
                      <td className="text-end pr-1">{pro.SalesRate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      {/* Godown */}
      {godownDialog && (
        <div className="fixed inset-0 bg-transparent bg-opacity-50 flex items-center justify-center  z-50">
          <div className="bg-white rounded shadow-xl w-full max-w-md">
            <div className="flex flex-col">
              <div className="flex justify-between items-center px-2 py-0.5 bg-gradient-to-r from-green-800 to-indigo-50 text-white ">
                <h2>Godown List</h2>
                <MdClear
                  onClick={() => setgodownDialog(false)}
                  className="text-black cursor-pointer"
                />
              </div>
              <div className="text-start px-2 py-2">
                <input
                  placeholder="--Godown...."
                  className="focus:outline-none focus:bg-amber-200 border border-slate-200"
                />
              </div>
              <table className="  px-10">
                <thead>
                  <tr className="bg-gray-100 text-left text-gray-600 px-2 py-5 font-bold text-sm">
                    <td className="w-[20px] text-center py-1">S.N</td>
                    <td className="w-[200px] text-start py-1 px-2">Godown</td>
                  </tr>
                </thead>
                <tbody className="px-3">
                  {godownList.map((god, index) => (
                    <tr
                    key={index}
                      onClick={(e) => {
                        handleInputChange(id, "Godown", god.GodownDesc);
                      }}
                      className="hover:bg-green-100 transition-colors cursor-pointer   text-left font-medium border border-b-1 border-slate-200"
                    >
                      <td className="w-[20px] text-center">{index + 1}</td>
                      <td className="w-[200px] text-start">{god.GodownDesc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      {/* Unit */}
      {unitDialog && (
        <div className="fixed inset-0 bg-transparent bg-opacity-50 flex items-center justify-center  z-50">
          <div className="bg-white rounded shadow-xl w-full max-w-md p-2">
            <div className="flex flex-col">
              <div className="flex justify-between items-center px-2 py-0.5 bg-gradient-to-r from-green-800 text-white to-indigo-50 ">
                <h2>Unit List</h2>
                <MdClear
                  onClick={() => setunitDialog(false)}
                  className="text-black cursor-pointer"
                />
              </div>
              <div className="text-start px-2 py-2">
                <input
                  placeholder="--Unit...."
                  className="focus:outline-none focus:bg-amber-200 border border-slate-200"
                />
              </div>
              <table className="  px-10">
                <thead>
                  <tr className="bg-gray-100 text-left text-gray-800 px-2 py-5 font-bold text-sm">
                    <td className="w-[20px] text-center py-1 ">S.N</td>
                    <td className="w-[200px] text-start py-1 ">Unit</td>
                  </tr>
                </thead>
                <tbody className="px-3">
                  {unitList.map((uni, index) => (
                    <tr
                    key={index}
                      onClick={(e) => {
                        handleInputChange(id, "Unit", uni.UnitDesc);
                      }}
                      className="hover:bg-green-100 transition-colors cursor-pointer   text-left font-medium px-3 border border-b-1 border-slate-200"
                    >
                      <td className="w-[20px] text-center">{index + 1}</td>
                      <td className="w-[200px] text-start">{uni.UnitDesc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      {/* Voucher */}
      {voucherDialog && (
        <div className="fixed inset-0 bg-transparent bg-opacity-50 flex items-center justify-center  z-50">
          <div className="bg-white rounded shadow-xl w-full max-w-md p-2">
            <div className="flex flex-col">
              <div className="flex justify-between items-center px-2 py-0.5 bg-gradient-to-r from-green-800 text-white to-indigo-50 ">
                <h2>Vouchers</h2>
                <MdClear
                  onClick={() => {
                    setVoucherDialog(false);
                  }}
                  className="text-black cursor-pointer"
                />
              </div>
              <div className="text-start px-2 py-2">
                <input
                  placeholder="--Voucher...."
                  className="focus:outline-none focus:bg-amber-200 border border-slate-200"
                />
              </div>
              <table className="  px-10">
                <thead>
                  <tr className="bg-gray-100 text-left text-gray-800 px-2 py-5 font-bold text-sm">
                    <td className="w-[20px] text-center py-1 ">S.N</td>
                    <td className="w-[200px] text-start py-1 ">Voucher</td>
                  </tr>
                </thead>
                <tbody className="px-3">
                  {voucherList.map((voucher, index) => (
                    <tr
                    key={index}
                      onClick={(e) => {
                        setVoucherNo("");
                        if (postDataStatus == "Edit") {
                          setPostDataStatus("EditValue");
                        } else {
                          // setPostDataStatus("DeleteValue")
                        }
                        onVoucherChange(voucher.VoucherNo);
                      }}
                      className="hover:bg-green-100 transition-colors cursor-pointer   text-left font-medium px-3 border border-b-1 border-slate-200"
                    >
                      <td className="w-[20px] text-center">{index + 1}</td>
                      <td className="w-[200px] text-start">
                        {voucher.VoucherNo}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
