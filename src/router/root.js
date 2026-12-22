import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import todoRouter from "./todoRouter";
import ProductsRouter from "./productsRouter";
import memberRouter from "./memberRouter";


const Loading = <div>로딩중입니다.....</div>
const Main = lazy(()=>import("../pages/MainPage"))

const About = lazy(()=>import("../pages/AboutPage"))

const TodoIndex = lazy(()=>import("../pages/todo/IndexPage"))

const ProductsIndex = lazy(()=>import("../pages/products/IndexPage"))


const root = createBrowserRouter([
    // URL 매핑을 해줍니다. 객체 형식으로 해줍니다.
    {
        path:"",
        element:
        <Suspense fallback={Loading}>
            <Main/>
        </Suspense>
    },
    {
        path:"about",
        element:<Suspense fallback={Loading}><About/></Suspense>
        //About 요청시 AboutPage 매핑합니다.
    },
    {
        path:"todo",
        element:<Suspense fallback={Loading}><TodoIndex/></Suspense>,
        children:todoRouter()
    },
    {
        path:"products",
        element:<Suspense fallback={Loading}><ProductsIndex/></Suspense>,
        children:ProductsRouter()
    },
    {
        path:"member",
        children:memberRouter()
    }
])
export default root;