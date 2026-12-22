import axios from "axios"
import jwtAxios from "../util/jwtUtil"

export const API_SERVER_HOST = 'http://localhost:8080'
const prefix = `${API_SERVER_HOST}/api/todo`

//read 에서 필요한 데이터를 요청하는 함수 작성해서 export 합니다.
export const getOne = async (tno) =>{
    // const res = await axios.get(`${prefix}/${tno}`)
    const res = await jwtAxios.get(`${prefix}/${tno}`)
    return res.data
}

export const getList = async (pageParam)=>{
    const{page,size} = pageParam;

    // const res = await axios.get(`${prefix}/list`,
    //     {params:{page:page, size:size}})

    const res = await jwtAxios.get(`${prefix}/list`,
        {params:{page:page, size:size}})
        return res.data;
}

export const postAdd = async (todoObj) =>{
    const res = await axios.post(`${prefix}/`,todoObj)
    return res.data
}


export const deleteOne = async (tno) =>{
    const res = await axios.delete(`${prefix}/${tno}`)
    return res.data
}

export const putOne = async(todo) =>{
    const  res = await axios.put(`${prefix}/${todo.tno}`,todo)
    return res.data
}