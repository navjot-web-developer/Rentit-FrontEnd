import { Outlet } from "react-router-dom";
import RenterHeader from "./RenterHeader";
import RenterSidebar from "./RenterSidebar";


export default function RenterMaster() {
    return (
        <>
   
                <RenterSidebar></RenterSidebar>
<label
  htmlFor="sbToggle"
  className="sidebar-backdrop"
  aria-label="Close menu"
/>
                <div className="panel-main">

                    <RenterHeader></RenterHeader>

                    <Outlet></Outlet>

                  
                </div>


        </>
    )
}