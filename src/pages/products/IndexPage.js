import { Outlet, useNavigate } from "react-router-dom";
import BasicLayout from "../../layouts/BasicLayout";

const IndexPage = () => {

    const navigate = useNavigate();

    const handleClickList = (() => {
        navigate({ pathname: 'list' })
    })

    const handleClickAdd = (() => {
        navigate({ pathname: 'add' })
    })
    return (
        <BasicLayout>
            <div className="text-black font-extrabold mt-10">
                Products Menus
            </div>

            <div className="w-full flex m-2 p-2">
                <div
                    className="text-xl m-1 p-2 w-20 font-extrabold text-center underline cursor-pointer"
                    onClick={handleClickList}
                >
                    LIST
                </div>
                <div
                    className="text-xl m-1 p-2 w-20 font-extrabold text-center underline cursor-pointer"
                    onClick={handleClickAdd}
                >
                    ADD
                </div>
            </div>

            <div className="flex flex-wrap w-full">
                <Outlet />
            </div>
        </BasicLayout>

    );
}
export default IndexPage;