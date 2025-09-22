// "use client";
// import { useState } from "react";


// import { getCustomerInfo } from "./customerApi";
// import useCartStore from "@/stores/useCartStore";
// import { toast } from "react-hot-toast";
// import useInfoModalStore from "@/stores/infoModalStore";
// import useWarningModalStore from "@/stores/warningModalStore";
// import { baseUrl } from "../utils/config";
// import { apiRequest } from "./apiCall";

//  const API_URL = `${baseUrl}/getCategory`;

// // const API_URL = 'http://192.168.1.85:8000/api/getCategory';


    
// //add address
// export const addCustomerAddress = async (categoryData) => {
//   try {
//     const payload = {
//       CategoryDesc: categoryData.CategoryDesc,
//       Status: categoryData.Status,
//       EnterBy: categoryData.EnterBy,
//       EnterDate: categoryData.EnterDate,
//       Gadget: categoryData.Gadget,
//       CategoryImg: categoryData.CategoryImg,
    
//     };
//     const response = await apiRequest(`/saveCategory`, true, {
//       method: "POST",
//       body: JSON.stringify(payload),
//     });
//     console.log("response from addCustomerAddress", response);
//     console.log("response.success", response.success);
//     // const responseData = await response.json();
//     // console.log("responseData", responseData);
//     if (response.success) {
//       // console.log("response.message", response.message);
//       toast.success(response.message);
//       return {
//         success: true,
//         message: response.message || "Category added successfully",
//         data: response.data,
//       };
//     } else {
//       if (!response.success) {
//         const errorBody = response;

//         const errorMessage =
//           errorBody?.errors?.[0]?.message ||
//           errorBody?.message ||
//           "Something went wrong";

//         toast.error(errorMessage);
//         console.log("errorMessage", errorMessage);
//         return {
//           success: false,
//           message: errorMessage,
//         };
//       }
//     }
//   } catch (err) {
//     console.error("Error adding address:", err);
//     return { success: false, message: "An unexpected error occurred" };
//   }
// };

