export const BASE_URL = 'http://localhost:3001'
//export const BASE_URL = 'https://rentit-1-inmr.onrender.com'

export const ADMIN_BASE_URL = BASE_URL + '/apis'
export const RENTER_BASE_URL = BASE_URL + '/renter'
//export const CUSTOMER_BASE_URL = BASE_URL + '/customer'

export const LOGIN = '/login'
export const REGISTER = '/register'
//Admin URLS
export const CATEGORY_ALL = '/category/all'
export const CATEGORY_MIN_DATA = '/category/getMinCategories'
export const CATEGORY_ADD = '/category/add'
export const CATEGORY_SINGLE_DATA = '/category/getSingleCategory'  
export const CATEGORY_UPDATE = '/category/updateCategory'
export const CATEGORY_DELETE = '/category/deleteCategory'
export const CATEGORY_CHANGE_STATUS = '/category/changeStatus' 

export const SUB_CATEGORY_ALL = '/subcategory/all'
export const GET_LIST_ACC_CATEGORY = '/subcategory/getListAccToCategory'
export const SUB_CATEGORY_ADD = '/subcategory/add'
export const SUB_CATEGORY_SINGLE_DATA = '/subcategory/getSingleSubCategory' 
export const SUB_CATEGORY_UPDATE = '/subcategory/updateSubCategory'
export const SUB_CATEGORY_DELETE = '/subcategory/deleteSubCategory'
export const SUB_CATEGORY_CHANGE_STATUS = '/subcategory/changeStatus' 

export const PRODUCTS_ALL = '/product/all'
export const PRODUCTS_UPDATE_STATUS = '/product/statusUpdate'

//Manage Renters
export const MANAGE_RENTERS = '/user/getAll'
export const MANAGE_BUYERS = '/user/getAll'




//Renter URLs
export const PRODUCT_ADD = '/products/add'
export const PRODUCT_VIEW = '/product/getSingleProduct'

export const PRODUCT_UPDATE = '/product/updateProduct'
export const RENTER_PRODUCTS_ALL = '/product/all'
export const PRODUCT_DELETE = '/product/deleteProduct'