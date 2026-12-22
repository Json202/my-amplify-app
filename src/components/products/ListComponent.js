import { useEffect, useState } from "react";
import { getList } from "../../api/productsApi"; // 경로 예시 교정
import useCustomMove from "../../hooks/useCustomMove"; // 커스텀 훅 명칭 일치화
import FetchingModal from "../common/FetchingModal"; // 모달 컴포넌트 임포트 가정
import { API_SERVER_HOST } from "../../api/todoApi";
import PageComponent from "../common/PageComponent";
import useCustomLogin from "../../hooks/useCustomLogin";

const initState = {
    dtoList: [],
    pageNumList: [],
    pageRequestDTO: null,
    prev: false,
    prevPage: 0,
    nextPage: 0,
    next: false,
    totalCount: 0, // 오타 수정 (totoalCount -> totalCount)
    current: 0
};

const ListComponent = () => {
    // useCustomMove에서 의존성 변수와 이동 함수들을 구조분해 할당
    const { page, size, refresh, moveToList, moveToRead } = useCustomMove();

    const [serverData, setServerData] = useState(initState);
    const [fetching, setFetching] = useState(false);

    const {exceptionHandle} = useCustomLogin()

    useEffect(() => {
        setFetching(true);

        // pageParam 객체 구조로 인자 전달 및 비동기 then 처리 구문 교정
        getList({ page, size })
            .then((data) => {
                console.log("Fetched data:", data);
                setServerData(data);
                setFetching(false);
            })
            .catch((error) => {
                exceptionHandle(error)
                // console.error("API Error:", error);
                // setFetching(false);
            });
    }, [page, size, refresh]); // 의존성 배열 문법 교정

    return (
        <div className="border-2 border-blue-100 mt-10 mr-2 ml-2">
            <h1>Products List Component</h1>

            {/* 로딩 모달 조건부 렌더링 문법 교정 */}
            {fetching && <FetchingModal />}

            {/* 추후 serverData.dtoList를 활용하여 목록 데이터 렌더링 구조 추가 가능 */}
            <div className="flex flex-wrap mx-auto p-6">
                {serverData?.dtoList?.map((product) => (
                    <div
                        key={product.pno}
                        className="w-1/2 p-1 rounded shadow-md border-2 cursor-pointer"
                        onClick={() => moveToRead(product.pno)}
                    >
                        <div className="flex flex-col h-full">
                            {/* 상품 번호 */}
                            <div className="font-extrabold text-2xl p-2 w-full">
                                {product.pno}
                            </div>

                            {/* 상품 이미지 및 정보 */}
                            <div className="text-xl m-1 p-2 w-full flex flex-col">
                                <div className="w-full overflow-hidden">
                                    <img
                                        alt={product.pname}
                                        className="m-auto rounded-md w-60"
                                        src={`${API_SERVER_HOST}/api/products/view/${product.uploadFileNames?.[0]}`}
                                    />
                                </div>

                                {/* 이름 및 가격 */}
                                <div className="bottom-0 font-extrabold bg-white mt-auto">
                                    <div className="text-center p-1">이름: {product.pname}</div>
                                    <div className="text-center p-1">가격: {product.price}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <PageComponent serverData={serverData} movePage={moveToList}></PageComponent>
        </div>
    );
};

export default ListComponent;