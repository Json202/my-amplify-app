import { useEffect, useState } from "react"
import { deleteOne, getOne, putOne } from "../../api/todoApi"
import useCustomMove from "../../hooks/useCustomMove"

const initState = {
    tno: 0,
    title: '',
    writer: '',
    dueDate: 'null',
    complete: false
}

const ModifyComponent = ({tno}) => {
    const [todo, setTodo] = useState({ ...initState })

    const {moveToList, moveToRead} = useCustomMove();

    useEffect(() => {
        getOne(tno).then(
            data => setTodo(data)
        )
    }, [tno])

    const handleChangeTodo = (e) =>{
        todo[e.target.name] = e.target.value;
        setTodo({...todo})
    }

    const handleChangeTodoComplete = (e) =>{
        const value = e.target.value;
        todo.complete = (value === 'Y')
        setTodo({...todo})
    }
    const handleClickModify = ()=>{
        putOne(todo).then(
            data =>{
                console.log("수정 결과 : " + data)
                moveToRead(tno)
            }
            
        )
    }
    const handleClickDelete = ()=>{
        deleteOne(tno).then(data => {
            console.log("삭제 결과 : " + data)
            moveToList()
        })
    }
       return (
        <div className="border-2 border-sky-200 mt-10 m-2 p-4">
            {/* TNO (읽기 전용) */}
            <div className="flex justify-center mt-10">
                <div className="relative mb-4 flex w-full flex-wrap items-stretch">
                    <div className="w-1/5 p-6 text-right font-bold">TNO</div>
                    <div className="w-4/5 p-6 rounded-r border border-solid shadow-md bg-gray-100">
                        {todo.tno}
                    </div>
                </div>
            </div>

            {/* WRITER (읽기 전용) */}
            <div className="flex justify-center">
                <div className="relative mb-4 flex w-full flex-wrap items-stretch">
                    <div className="w-1/5 p-6 text-right font-bold">WRITER</div>
                    <div className="w-4/5 p-6 rounded-r border border-solid shadow-md bg-gray-100">
                        {todo.writer}
                    </div>
                </div>
            </div>

            {/* TITLE (수정 가능) */}
            <div className="flex justify-center">
                <div className="relative mb-4 flex w-full flex-wrap items-stretch">
                    <div className="w-1/5 p-6 text-right font-bold">TITLE</div>
                    <input
                        className="w-4/5 p-6 rounded-r border border-solid border-neutral-300 shadow-md"
                        name="title"
                        type="text"
                        value={todo.title}
                        onChange={handleChangeTodo}
                    />
                </div>
            </div>

            {/* DUEDATE (수정 가능) */}
            <div className="flex justify-center">
                <div className="relative mb-4 flex w-full flex-wrap items-stretch">
                    <div className="w-1/5 p-6 text-right font-bold">DUEDATE</div>
                    <input
                        className="w-4/5 p-6 rounded-r border border-solid border-neutral-300 shadow-md"
                        name="dueDate"
                        type="date"
                        value={todo.dueDate}
                        onChange={handleChangeTodo}
                    />
                </div>
            </div>

            {/* COMPLETE (선택 가능) */}
            <div className="flex justify-center">
                <div className="relative mb-4 flex w-full flex-wrap items-stretch">
                    <div className="w-1/5 p-6 text-right font-bold">COMPLETE</div>
                    <select
                        name="complete"
                        className="border-solid border-2 rounded m-1 p-2"
                        onChange={handleChangeTodoComplete}
                        value={todo.complete ? "Y" : "N"}
                    >
                        <option value="Y">Completed</option>
                        <option value="N">Not Yet</option>
                    </select>
                </div>
            </div>

            {/* BUTTONS */}
            <div className="flex justify-end p-4">
                <button
                    type="button"
                    className="inline-block rounded p-4 m-2 text-xl w-32 text-white bg-red-500 hover:bg-red-600"
                    onClick={handleClickDelete}
                >
                    Delete
                </button>
                <button
                    type="button"
                    className="rounded p-4 m-2 text-xl w-32 text-white bg-blue-500 hover:bg-blue-600"
                    onClick={handleClickModify}
                >
                    Modify
                </button>
            </div>
        </div>
    );
}
export default ModifyComponent;