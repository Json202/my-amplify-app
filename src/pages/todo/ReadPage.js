import { useCallback } from "react";
import { createSearchParams, useNavigate, useParams, useSearchParams } from "react-router-dom";
import ReadComponent from "../../components/todo/ReadComponent";

const ReadPage = () => {

    //페이지 정보, 조회정보..하나 이상의 정보가 넘어옴..
    const { tno } = useParams();

    // const navigate = useNavigate();

    // const [queryParams] = useSearchParams();

    // const page = queryParams.get("page") ? parseInt(queryParams.get("page")) : 1
    // const size = queryParams.get("size") ? parseInt(queryParams.get("size")) : 10

    // const queryStr = createSearchParams({ page, size }).toString();

    // navigate({
    //     pathname: `/todo/modify/${tno}`,
    //     search: queryStr
    // })

    // const moveToModify = useCallback((tno) => {
    //     navigate({ pathname: `/todo/modify/${tno}`, search: queryStr })
    // }, [tno, page, size]);


    // const moveToList = useCallback(() => {
    //     navigate({ pathname: `/todo/list`, search: queryStr })
    // }, [page, size]);


    return (
        <div className="text-3xl font-extrabold">
            Todo Read Page Component {tno}

            <ReadComponent tno={tno}></ReadComponent>
            {/* <div>
                {/* <button onClick={()=>moveToModify(33)}>Test Modify</button>
                <button onClick={()=>moveToList()}>Test List</button> */}
                {/* <div>
                <button className="m-2 rounded bg-blue-500 px-4 py-2 text-base font-bold text-white hover:bg-blue-600" 
                onClick={() => moveToModify(34)}>Test Modify</button><br/>
                <button className="m-2 rounded bg-blue-500 px-4 py-2 text-base font-bold text-white hover:bg-blue-600"
                onClick={() => moveToList()}>Test List</button>
            </div> 

            </div> */} 
        </div>
    )

    
}
export default ReadPage; 