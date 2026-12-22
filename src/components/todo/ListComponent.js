import { useEffect, useState } from "react";
import useCustomMove from "../../hooks/useCustomMove"
import { getList } from "../../api/todoApi";
import PageComponent from "../common/PageComponent";

//PageResponseDTO 객체를 매핑할 초기화 객체 선언
const initState = {
    dtoList: [],
    pageNumList: [],
    pageRequestDTO: null,
    prev: false,
    next: false,
    prevPage: 0,
    nextPage: 0,
    totalPage: 0,
    totalCount: 0,
    current: 0
}

const ListComponent = () => {
    const { page, size, moveToList, moveToRead, refresh} = useCustomMove();

    //객체 초기화..
    const [serverData, setServerData] = useState(initState);

    useEffect(() => {
        getList({ page, size }).then(data => {
            console.log(data)
            setServerData(data)
        })
    }, [page, size, refresh])


    return (
        <div className="border-2 border-blue-100 mt-10 mr-2 ml-2">
            <div className="flex flex-wrap mx-auto justify-center p-6">
                {serverData?.dtoList?.map((todo) => (
                    <div
                        key={todo.tno}
                        className="w-full min-w-[300px] p-2 m-2 rounded shadow-md"
                        onClick={()=>moveToRead(todo.tno)}
                    >
                        <div className="flex items-center">
                            {/* 번호 (tno) */}
                            <div className="font-extrabold text-2xl p-2 w-1/12">
                                {todo.tno}
                            </div>

                            {/* 제목 (title) */}
                            <div className="text-xl m-1 p-2 w-8/12 font-extrabold">
                                {todo.title}
                            </div>

                            {/* 마감일 (dueDate) */}
                            <div className="text-base m-1 p-2 w-3/12 font-medium text-right">
                                {todo.dueDate}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <PageComponent serverData={serverData} movePage={moveToList}></PageComponent> 
        </div>

    );
}
export default ListComponent;