import { useEffect, useState } from "react";
import useCustomMove from "../../hooks/useCustomMove";
import { API_SERVER_HOST } from "../../api/todoApi";
import { getOne } from "../../api/productsApi";
import FetchingModal from "../common/FetchingModal";

const initState = { pno: 0, pname: '', pdesc: '', price: 0, uploadFileNames: [] }

const host = API_SERVER_HOST

const ReadComponent = ({ pno }) => {
    const [product, setProduct] = useState(initState);
    const [fetching, setFetching] = useState(false);

    // 화면 이동용 함수
    const { moveToList, moveToModify } = useCustomMove();

    useEffect(() => {
        setFetching(true);

        getOne(pno).then((data) => {
            setProduct(data);
            setFetching(false);
        });
    }, [pno]); // pno가 변경될 때만 실행

    return (
        <div className="border-2 border-sky-200 mt-10 m-2 p-4">
            {fetching ? <FetchingModal /> : null}

            <div>
                {/* 상품 번호 (PNO) */}
                <div className="flex justify-center mt-10">
                    <div className="relative mb-4 flex w-full flex-wrap items-stretch">
                        <div className="w-1/5 p-6 text-right font-bold">PNO</div>
                        <div className="w-4/5 p-6 rounded-r border border-solid shadow-md">
                            {product.pno}
                        </div>
                    </div>
                </div>

                {/* 상품명 (PNAME) */}
                <div className="flex justify-center">
                    <div className="relative mb-4 flex w-full flex-wrap items-stretch">
                        <div className="w-1/5 p-6 text-right font-bold">PNAME</div>
                        <div className="w-4/5 p-6 rounded-r border border-solid shadow-md">
                            {product.pname}
                        </div>
                    </div>
                </div>

                {/* 가격 (PRICE) */}
                <div className="flex justify-center">
                    <div className="relative mb-4 flex w-full flex-wrap items-stretch">
                        <div className="w-1/5 p-6 text-right font-bold">PRICE</div>
                        <div className="w-4/5 p-6 rounded-r border border-solid shadow-md">
                            {product.price}
                        </div>
                    </div>
                </div>

                {/* 설명 (PDESC) */}
                <div className="flex justify-center">
                    <div className="relative mb-4 flex w-full flex-wrap items-stretch">
                        <div className="w-1/5 p-6 text-right font-bold">PDESC</div>
                        <div className="w-4/5 p-6 rounded-r border border-solid shadow-md">
                            {product.pdesc}
                        </div>
                    </div>
                </div>

                {/* 업로드된 이미지 목록 */}
                <div className="w-full justify-center flex flex-col m-auto items-center">
                    {product.uploadFileNames?.map((imgFile, i) => (
                        <img
                            key={i}
                            alt={`product_img_${i}`}
                            className="p-4 w-1/2"
                            src={`${host}/api/products/view/${imgFile}`}
                        />
                    ))}
                </div>

                {/* 버튼 영역 (수정 / 목록) */}
                <div className="flex justify-end p-4">
                    <button
                        type="button"
                        className="inline-block rounded p-4 m-2 text-xl w-32 text-white bg-red-500"
                        onClick={() => moveToModify(product.pno)}
                    >
                        Modify
                    </button>
                    <button
                        type="button"
                        className="rounded p-4 m-2 text-xl w-32 text-white bg-blue-500"
                        onClick={moveToList}
                    >
                        List
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ReadComponent;