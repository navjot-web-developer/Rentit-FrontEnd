import { Outlet } from "react-router-dom";
import AdminHeader from "./AdminHeader";
import AdminSidebar from "./AdminSidebar";


export default function AdminLayout() {
    return (
        <>
   
                <AdminSidebar></AdminSidebar>
<label
  htmlFor="sbToggle"
  className="sidebar-backdrop"
  aria-label="Close menu"
/>
                <div className="panel-main">

                    <AdminHeader></AdminHeader>

                    <Outlet></Outlet>

                  
                </div>


        </>
    )
}