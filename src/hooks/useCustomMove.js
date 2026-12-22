import { useState } from "react";
import { createSearchParams, useNavigate, useSearchParams } from "react-router-dom";

const getNum = (param, defaultValue) =>{
    if(!param){
        return defaultValue
    }
    return parseInt(param);
}

const useCustomMove = ()=> {
    const navigate = useNavigate();

    const [refresh, setRefresh] = useState(false);

    const [queryParams] = useSearchParams();

    const page = getNum(queryParams.get('page'),1)
    const size = getNum(queryParams.get('size'),10)

    const queryDefault = createSearchParams({page, size}).toString();//새로운 파라미터 추가
    
    const moveToRead = (num) =>{
        console.log(num);

        navigate({pathname:`../read/${num}`, search:queryDefault})

    }

    const moveToList = (pageParam) =>{
        let queryStr = "";

        if(pageParam){
            const pageNum = getNum(pageParam.page,1)
            const sizeNum = getNum(pageParam.size,10)

            queryStr = createSearchParams({page:pageNum, size:sizeNum}).toString();
        }else{
            queryStr = queryDefault;
        }
        setRefresh(!refresh)
        navigate({pathname:`../list`, search:queryStr})
    }

    //글번호를 파라미터로 받아서 해당 글번호를 넘겨주는 수정 페이지로 이동하도록 정의 해보세요.
    const moveToModify = (num) =>{
        console.log(queryDefault);

        navigate({pathname:`../modify/${num}`, search:queryDefault})
    }

    return {moveToList, moveToModify, moveToRead, page, size, refresh}
}
export default useCustomMove;