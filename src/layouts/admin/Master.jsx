import { Outlet } from "react-router-dom";
import AdminHeader from "./AdminHeader";
import AdminSidebar from "./AdminSidebar";


export default function Master() {
    return (
        <>
         <main>
    
   <div className="app">
                <AdminSidebar></AdminSidebar>
		<label
		  htmlFor="sbToggle"
		  className="sidebar-backdrop"
		  aria-label="Close menu"
		/>
						 <div class="app-main">
                    <AdminHeader></AdminHeader>

                    <Outlet></Outlet>

              </div>     
              

 </div>
 </main>
        </>
    )
}