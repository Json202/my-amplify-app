//특정 번호에 의해서 todoApi 의 getOne 을 호출하도록 구성함...
//이때 글번호에 따라서 함수(useEffect) 를 재실행 해야 하도록 구성함..
//모두 비동기 형태로 통신함..

import { useEffect, useState } from "react"
import { getOne } from "../../api/todoApi";
import { data } from "react-router-dom";
import useCustomMove from "../../hooks/useCustomMove";

//초기화 객체 선언..
const initState = {
    tno : 0,
    title: '',
    writer : '',
    complete : false,
    dueDate :''
}

const ReadComponent = ({tno}) =>{
    const[todo, setTodo] = useState(initState);

    const {moveToList} = useCustomMove();
    const {moveToModify} = useCustomMove();

    useEffect(()=>{
        //서버에 요청을 보낼 로직을 작성합니다.

        getOne(tno).then(data =>{
            console.log(data);
            //객체 상태 바꿔줘야함
            setTodo(data)
        }).catch((error)=>{
            console.log(error.message)
            alert("없는 글번호 이거나 잘못된 요청임")
        })
    },[tno])

    const makeDiv = (title, value) =>
        <div className="flex justify-center">
            <div className="relative mb-4 flex w-full flex-wrap items-stretch">
                {/* 제목(Title) 영역 */}
                <div className="w-1/5 p-6 text-right font-bold">
                    {title}
                </div>

                {/* 내용(Value) 영역 */}
                <div className="w-4/5 p-6 rounded-r border border-solid shadow-md">
                    {value}
                </div>
            </div>
        </div>

    //이후에는 todo 객체의 데이터를 이용해서 화면의 요소를 생성하는 작업을 return() 에 정의 합니다.
    return(
        <div className="border-2 border-sky-200 mt-10 m-2 p-4">
            {makeDiv('TNO',todo.tno)}
            {makeDiv('Writer',todo.writer)}
            {makeDiv('Title',todo.title)}
            {makeDiv('Due Date',todo.dueDate)}
            {makeDiv('Complete',todo.complete)}

            <div className="flex justify-end p-4">
                <button 
                type="button" className="rounded p-4 m-2 text-xl w-32 text-white bg-blue-500"
                onClick={()=>moveToList()}
                >
                    List
                </button>

                <button 
                type="button" className="rounded p-4 m-2 text-xl w-32 text-white bg-blue-500"
                onClick={()=>moveToModify(tno)}
                >
                    Modify Page
                </button>
            </div>
        </div>
    );
    
}
export default ReadComponent;