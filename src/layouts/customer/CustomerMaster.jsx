import { Outlet } from "react-router-dom";
import CustomerHeader from "./CustomerHeader";
import CustomerFooter from "./CustomerFooter";


export default function Master() {
    return (
        <>
   <div className="app">
                
		<label
		  htmlFor="sbToggle"
		  className="sidebar-backdrop"
		  aria-label="Close menu"
		/>
						<div className="app-main">

                    <CustomerHeader></CustomerHeader>

                    <Outlet></Outlet>

                  <CustomerFooter></CustomerFooter>

                </div>

 </div>
        </>
    )
}