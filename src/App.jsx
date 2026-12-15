
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import Login from './components/auth/Login';
import UserLogin from './components/auth/UserLogin';

//Customer Panel
import CustomerMaster from './layouts/customer/CustomerMaster';
import Home from './components/customer/Home';
import Products from './components/customer/product/Products';
import Categories from './components/customer/category/Categories';
import Work from './components/customer/works/HowItWorks';

// Admin Imports
import Master from './layouts/admin/Master';
import AdminDashboard from './components/admin/dashboard/Dashboard';
import ManageCategory from './components/admin/category/ManageCategory';
import ManageSubCategory from './components/admin/subcategory/ManageSubCategory';
import ManageProduct from './components/admin/product/ManageProducts';
import ManageRenters from './components/admin/renter/ManageRenters';
import ManageBuyers from './components/admin/buyer/ManageBuyers';
import ManageBooking from './components/admin/booking/ManageBooking';
import ManagePayments from './components/admin/payment/ManagePayments';
import ManageReviews from './components/admin/review/ManageReviews';
import ManageProfile from './components/admin/profile/ManageProfile';
import ManageSupport from './components/admin/support/ManageSupport';
import ManageReports from './components/admin/reports/ManageReports';

// Renter Imports
import RenterMaster from './layouts/renter/RenterMaster';
import RenterDashboard from './components/renter/dashboard/ManageDashboard';
import AddProduct from './components/renter/product/AddProduct';
import EditProduct from './components/renter/product/EditProduct';
import RenterProduct from './components/renter/product/ManageProduct';
import RenterEarning from './components/renter/earning/ManageEarning';
import RenterRating from './components/renter/rating/Rating';
import RenterProfile from './components/renter/renterProfile/RenterProfile';
import RenterBooking from './components/renter/booking/ManageBooking';
import BookingRequest from './components/renter/booking/BookingRequest';

function App() {
    return (
        <>
            <BrowserRouter>
                <Routes>

                    {/* Login */}
                    <Route path='/login' element={<Login />} />
                    <Route path='/renter/login' element={<UserLogin />} />
                    {/* Admin Routes */}

                    <Route path='/' element={<CustomerMaster />}>
                        <Route index element={<Home />} />
                        <Route path='products' element={<Products />} />
                        <Route path='categories' element={<Categories />} />
                        <Route path='howitworks' element={<Work />} />
                        
                    </Route>


                    <Route path='/admin' element={<Master />}>
                        <Route index element={<AdminDashboard />} />

                        <Route path='category/list' element={<ManageCategory />} />
                        <Route path='sub-category/list' element={<ManageSubCategory />} />
                        <Route path='product/list' element={<ManageProduct />} />
                        <Route path='renters/list' element={<ManageRenters />} />
                        <Route path='buyers/list' element={<ManageBuyers />} />
                        <Route path='booking/list' element={<ManageBooking />} />
                        <Route path='payments/list' element={<ManagePayments />} />
                        <Route path='reviews/list' element={<ManageReviews />} />
                        <Route path='profile' element={<ManageProfile />} />
                        <Route path='support' element={<ManageSupport />} />
                        <Route path='reports' element={<ManageReports />} />
                    </Route>

                    {/* Renter Routes */}
                    <Route path='/renter' element={<RenterMaster />}>

                        {/* Dashboard */}
                        <Route index element={<RenterDashboard />} />
                        <Route path='dashboard' element={<RenterDashboard />} />

                        {/* Products */}
                        <Route path='product/add' element={<AddProduct />} />
                        <Route path='product/edit/:id' element={<EditProduct />} />
                        <Route path='product/list' element={<RenterProduct />} />

                        {/* Earnings */}
                        <Route path='earning' element={<RenterEarning />} />

                        {/* Ratings */}
                        <Route path='rating' element={<RenterRating />} />

                        {/* Profile */}
                        <Route path='profile' element={<RenterProfile />} />

                        {/* Bookings */}
                        <Route path='booking/list' element={<RenterBooking />} />
                        <Route path='booking/request' element={<BookingRequest />} />

                    </Route>

                </Routes>
            </BrowserRouter>

            <Toaster />
        </>
    );
}

export default App;
