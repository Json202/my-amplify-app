import React, { useEffect, useRef, useState } from 'react';
import FetchingModal from '../../components/common/FetchingModal';
import { API_SERVER_HOST } from '../../api/todoApi';
import { deleteOne, getOne, putProduct } from '../../api/productsApi';
import useCustomMove from '../../hooks/useCustomMove';

const initState = {
    pno: 0,
    pname: '',
    pdesc: '',
    price: 0,
    delFlag: false,
    uploadFileNames: []
};
const host = API_SERVER_HOST
// 상위 컴포넌트(ModifyPage)로부터 pno를 props로 전달받습니다.
const ModifyComponent = ({ pno }) => {

    const [product, setProduct] = useState(initState);

    // 서버와 통신 중(로딩 상태)인지 여부를 판별할 래퍼 상태
    const [fetching, setFetching] = useState(false);

    const [result, setResult] = useState(null)
    const uploadRef = useRef();

    const {moveToRead,moveToList} = useCustomMove();

    useEffect(() => {
        // 1. 데이터를 가져오기 전 로딩 상태를 true로 전환
        setFetching(true);

        // 2. 비동기 통신으로 서버에서 pno에 해당하는 상품 정보를 조회
        getOne(pno).then((data) => {
            setProduct(data);      // 상태에 응답 데이터 반영
            setFetching(false);    // 로딩 상태를 false로 전환
        });

    }, [pno]);

    const handleClickDelete= () =>{
        setFetching(true)
        deleteOne(pno).then(data =>{
            setResult("Deleted")
            setFetching(false)
        })
    }
    
    const handleChangeProduct = (e) => {
        // 이벤트가 발생한 input 태그의 name 속성과 value 값을 구조 분해 할당으로 추출
        const { name, value } = e.target;

        // 불변성을 지키기 위해 스프레드 연산자(...)를 사용해 기존 값을 복사한 뒤, 
        // 변경된 name 속성의 값만 덮어씌워 새로운 객체로 상태를 업데이트합니다.
        setProduct({
            ...product,
            [name]: value
        });
    };
    const deleteOldImages = (imageName) => {
        const resultFileNames = product.uploadFileNames.filter(fileName => fileName !== imageName)

        product.uploadFileNames = resultFileNames;

        setProduct({ ...product })
    }
    const handleClickModify = async () => {
        // 1. ref를 참조하여 새롭게 추가된 파일 목록을 가져옵니다.
        const files = uploadRef.current.files;
        const formData = new FormData();

        // 2. 새로 추가된 파일들을 FormData에 'files'라는 키 이름으로 추가합니다.
        for (let i = 0; i < files.length; i++) {
            formData.append("files", files[i]);
        }

        // 3. 상품의 일반 텍스트 및 숫자 데이터를 추가합니다.
        formData.append("pname", product.pname);
        formData.append("pdesc", product.pdesc);
        formData.append("price", product.price);
        formData.append("delFlag", product.delFlag);

        // 4. 기존 이미지 중 유지할 파일명(uploadFileNames) 목록을 추가합니다.
        if (product.uploadFileNames && product.uploadFileNames.length > 0) {
            for (let i = 0; i < product.uploadFileNames.length; i++) {
                formData.append("uploadFileNames", product.uploadFileNames[i]);
            }
        }

        // 5. 서버 통신 상태 활성화 및 데이터 전송
        setFetching(true);

        try {
            const response = await putProduct(pno, formData);
            console.log("수정 완료 응답:", response);
            setResult('Modified')
            // 수정이 완료되면 보통 상세 페이지나 목록 페이지로 이동시킵니다.
             moveToList();
        } catch (error) {
            console.error("수정 요청 중 오류 발생:", error);
            setFetching(false)
        } finally {
            setFetching(false);
        }
    };

    return (
        <div className="border-2 border-sky-200 mt-10 m-2 p-4">
            Product Modify Component - 상품 번호: {pno}
            {fetching ? <FetchingModal /> : <></>}

            <div>
                {/* Product Name 입력 창 */}
                <div className="flex justify-center">
                    <div className="relative mb-4 flex w-full flex-wrap items-stretch">
                        <div className="w-1/5 p-6 text-right font-bold">Product Name</div>
                        <input
                            className="w-4/5 p-6 rounded-r border border-solid border-neutral-300 shadow-md"
                            name="pname"
                            type="text"
                            value={product.pname || ''}
                            onChange={handleChangeProduct}
                        />
                    </div>
                </div>

                {/* Desc 입력 창 (Textarea) */}
                <div className="flex justify-center">
                    <div className="relative mb-4 flex w-full flex-wrap items-stretch">
                        <div className="w-1/5 p-6 text-right font-bold">Desc</div>
                        <textarea
                            className="w-4/5 p-6 rounded-r border border-solid border-neutral-300 shadow-md resize-y"
                            name="pdesc"
                            rows="4"
                            value={product.pdesc || ''}
                            onChange={handleChangeProduct}
                        />
                    </div>
                </div>

                {/* Price 입력 창 */}
                <div className="flex justify-center">
                    <div className="relative mb-4 flex w-full flex-wrap items-stretch">
                        <div className="w-1/5 p-6 text-right font-bold">Price</div>
                        <input
                            className="w-4/5 p-6 rounded-r border border-solid border-neutral-300 shadow-md"
                            name="price"
                            type="number"
                            value={product.price || 0}
                            onChange={handleChangeProduct}
                        />
                    </div>
                </div>

                {/* DELETE 플래그 선택창 (소프트 딜리트) */}
                <div className="flex justify-center">
                    <div className="relative mb-4 flex w-full flex-wrap items-stretch">
                        <div className="w-1/5 p-6 text-right font-bold">DELETE</div>
                        <select
                            name="delFlag"
                            value={product.delFlag}
                            onChange={handleChangeProduct}
                            className="w-4/5 p-6 rounded-r border border-solid border-neutral-300 shadow-md"
                        >
                            <option value={false}>사용</option>
                            <option value={true}>삭제</option>
                        </select>
                    </div>
                </div>

                {/* Files 새 파일 추가 업로드용 Input */}
                <div className="flex justify-center">
                    <div className="relative mb-4 flex w-full flex-wrap items-stretch">
                        <div className="w-1/5 p-6 text-right font-bold">Files</div>
                        <input
                            ref={uploadRef}
                            className="w-4/5 p-6 rounded-r border border-solid border-neutral-300 shadow-md"
                            type="file"
                            multiple={true}
                        />
                    </div>
                </div>

                {/* Images 기존에 업로드된 이미지 리스트 및 제거 버튼 */}
                <div className="flex justify-center">
                    <div className="relative mb-4 flex w-full flex-wrap items-stretch">
                        <div className="w-1/5 p-6 text-right font-bold">Images</div>
                        <div className="w-4/5 justify-center flex flex-wrap items-start">
                            {product.uploadFileNames?.map((imgFile, i) => (
                                <div key={i} className="flex justify-center flex-col w-1/3 m-1 align-baseline border p-2">
                                    <button
                                        type="button"
                                        className="bg-blue-500 text-sm text-white py-1 mb-2 rounded hover:bg-blue-600"
                                        onClick={() => deleteOldImages(imgFile)}
                                    >
                                        DELETE
                                    </button>
                                    <img
                                        alt={`product-${i}`}
                                        className="w-full object-cover"
                                        src={`${host}/api/products/view/${imgFile}`}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex justify-end p-4">
                {/* 1. 삭제 버튼 */}
                <button
                    type="button"
                    className="rounded p-4 m-2 text-xl w-32 text-white bg-red-500 hover:bg-red-600"
                    onClick={handleClickDelete}
                >
                    Delete
                </button>

                {/* 2. 수정 완료 버튼 */}
                <button
                    type="button"
                    className="inline-block rounded p-4 m-2 text-xl w-32 text-white bg-orange-500 hover:bg-orange-600"
                    onClick={handleClickModify}
                >
                    Modify
                </button>

                {/* 3. 목록 이동 버튼 */}
                <button
                    type="button"
                    className="rounded p-4 m-2 text-xl w-32 text-white bg-blue-500 hover:bg-blue-600"
                    onClick={moveToList}
                >
                    List
                </button>
            </div>
        </div>
    );
};

export default ModifyComponent;