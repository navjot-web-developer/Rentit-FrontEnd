import { Outlet } from "react-router-dom";
import RenterHeader from "./RenterHeader";
import RenterSidebar from "./RenterSidebar";


export default function RenterMaster() {
    return (
        <>
     <main>
    
         <div className="app">
                <RenterSidebar></RenterSidebar>
                <label
                htmlFor="sbToggle"
                className="sidebar-backdrop"
                aria-label="Close menu"
                />
               
						 <div class="app-main">

                    <RenterHeader></RenterHeader>

                    <Outlet></Outlet>

                  
                </div>
 </div>
 </main>

        </>
    )
}