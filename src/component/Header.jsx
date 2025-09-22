import { useState } from "react";
import { BiShoppingBag } from "react-icons/bi";
import { CgSearch } from "react-icons/cg";
import { IoIosNotifications } from "react-icons/io";
import { TbCarTurbine } from "react-icons/tb";

function Header(){
  const [isDropDown,setIsDropDown] = useState(false)

  const _clickUser = () =>{
    setIsDropDown(!isDropDown)
   
  }
    return(
        <>
        <div className="flex bg-slate-300 items-center justify-between px-5 py-2">
            <div className="relative w-[60%]">
                <div className="w-[60%] flex mr-20">
                <input type="text" placeholder="search product"
                className="border border-gray-300 outline-none w-full rounded-full px-8 py-1
                bg-white" />
            </div>
            <CgSearch className="absolute  top-2.5 left-2 text-gray-400"/>
            </div>
            <div className=" flex gap-10 items-center">
                <div className="relative">
                        {/* Notification Bell Icon */}
                        <div className=" bg-white size-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer">
                            <IoIosNotifications className="text-gray-600 size-4" />
                        </div>
                        
                        {/* Notification Badge */}
                        <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full size-4 flex items-center justify-center">
                             9
                         </div>
                        </div>
                <div className="ring ring-blue-500 rounded-full p-1 size-8">
                    <img src="https://i01.appmifile.com/webfile/globalimg/products/m/redmi-note-9/s1phoneend.png" width='15px' height='15px' alt="" 
                    className="w-full h-full"/>
                </div>
               <div onClick={()=>{
                
               }} className="relative cursor-pointer">
                 <button onClick={()=>{
                  _clickUser()
                 }} className="text-sm font-semibold border-1 border-slate-400 rounded p-1 bg-white  hover:bg-gray-100 transition-colors">Log in</button>

                 { isDropDown && (
                  <div className="absolute rounded-sm mt-2 right-0 w-50 bg-white p-1">
                  <p className="text-black text-sm hover:bg-slate-200 border-b-1 border-slate-200 px-5 py-1">View Profile</p>
                  <p className="text-black text-sm hover:bg-slate-200 border-b-1 border-slate-200">Log out</p>
                 </div>
                 )

                 }
               </div>
            </div>
          </div>
        </>
    )
}

export default Header;