import { useSearchParams } from "react-router-dom";
import ListComponent from "../../components/todo/ListComponent";

const ListPage = ()=>{

    const[queryParams] = useSearchParams();//?이후에 오는 모든 쿼리 문자열을 리턴해줌..
    const page = queryParams.get("page")?parseInt(queryParams.get("page")):1
    const size = queryParams.get("size")?parseInt(queryParams.get("size")):10

    return(
        <div className="p-4 w-full bg-white">
            <div className="text-3xl font-extrabold">
                Todo List Page Component {page}.........{size}
            </div>

            <ListComponent></ListComponent>
        </div>
    );
}
export default ListPage;