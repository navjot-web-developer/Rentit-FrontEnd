import { BrowserRouter, Route, Routes } from 'react-router-dom'
import toast, { Toaster } from 'react-hot-toast';
import Login from './components/auth/Login'
import Master from './layouts/Admin/Master'
import AdminDashboard from './components/admin/dashboard/Dashboard'
import ManageCategory from './components/admin/Category/ManageCategory'
import ManageSubCategory from './components/admin/subcategory/ManageSubCategory'
import AddCategory from './components/admin/Category/AddCategory'


import ManageProduct from './components/admin/product/ManageProducts'

function App() {


  return (
    <>

      <BrowserRouter>


        <Routes>

          <Route path='/login' element={<Login/>}></Route>
           <Route path='/' element={<Master/>}>
          
			//Category 
            <Route path='/' element={<AdminDashboard/>}></Route>
            <Route path='/category/list' element={<ManageCategory/>}></Route>
            <Route path='/category/add' element={<AddCategory/>}></Route>
			
			//Subcategory
			
            <Route path='/sub-category/list' element={<ManageSubCategory/>}></Route>
            
			
			<Route path='/product/list' element={<ManageProduct/>}></Route>
		  
		  
          </Route>
        

        </Routes>

      </BrowserRouter>

     <Toaster />
    </>
  )
}

export default App
