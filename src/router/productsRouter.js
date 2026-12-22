import { lazy, Suspense } from "react";
import { Navigate } from "react-router-dom";
import ModifyPage from "../pages/products/ModifyPage";
const ProductsRouter = ()=>{

    const Loading = <div>로딩중입니다.....</div>
    const ProductstList = lazy(()=>import("../pages/products/ListPage"))
    const ProductsAdd = lazy(()=>import("../pages/products/AddPage"))
    const ProductsRead = lazy(()=>import("../pages/products/ReadPage"))
    const ProductsModify = lazy(()=>import("../pages/products/ModifyPage"))
    return[
        {
            path : 'list',
            element : <Suspense  fallback={Loading}><ProductstList/></Suspense>
        },
        {
            
            path : '',
            element : <Navigate replace to="/products/list"/>
        },
        {
            
            path : 'add',
            element : <Suspense  fallback={Loading}><ProductsAdd/></Suspense>
        },
        {
            
            path : 'read/:pno',
            element : <Suspense  fallback={Loading}><ProductsRead/></Suspense>
        },
        {
            
            path : 'modify/:pno',
            element : <Suspense  fallback={Loading}><ProductsModify/></Suspense>
        },
    ]
}
export default ProductsRouter;