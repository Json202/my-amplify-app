import { useRef, useState } from "react";
import { postAdd } from "../../api/productsApi";
import FetchingModal from "../common/FetchingModal";
import ResultModal from "../common/ResultModal";
import useCustomMove from "../../hooks/useCustomMove";

const initState = {
    pname: '', pdesc:'', price:0, files:[]
}

const AddComponent = () => {

    const [product, setProduct] = useState({...initState})
    
    //useRef 사용
    const uploadRef = useRef()

    const [fetching, setFetching] = useState(false);
    const [result, setResult] = useState(null)

    const {moveToList} = useCustomMove();

    const handleChangeProduct = (e)=>{
        product[e.target.name] = e.target.value
        setProduct({...product})
    }

    const handleClickAdd = (e) =>{
        //current 는 현재 참조하는 있는 DOM 객체를 리턴함
        const files = uploadRef.current.files

        //form data 추가 
        const formData = new FormData()

        for(let i =0; i<files.length; i++){
            formData.append("files",files[i]);
        }

        //다른 데이터 form 처리..
        formData.append("pname",product.pname)
        formData.append("pdesc",product.pdesc)
        formData.append("price",product.price)

        console.log(formData)
        setFetching(true)
        postAdd(formData).then(
            data=>{
                setFetching(false)
                setResult(data.result)
            }
        )
    }
    const closeModal = () =>{
        setResult(null)
        moveToList({page:1})
    }

    return (
        <div className="border-2 border-sky-200 mt-10 m-2 p-4">
            {fetching? <FetchingModal/>:<></>}
            {
                result?
                <ResultModal
                    title={'Product Add Result'}
                    content={`${result}번 등록 완료`}
                    callbackFn={closeModal}
                />:<></>
            }
            {/* Product Name 입력부 */}
            <div className="flex justify-center">
                <div className="relative mb-4 flex w-full flex-wrap items-stretch">
                    <div className="w-1/5 p-6 text-right font-bold">Product Name</div>
                    <input
                        className="w-4/5 p-6 rounded-r border border-solid border-neutral-300 shadow-md"
                        name="pname"
                        type="text"
                        value={product.pname}
                        onChange={handleChangeProduct}
                    />
                </div>
            </div>

            {/* Description 입력부 */}
            <div className="flex justify-center">
                <div className="relative mb-4 flex w-full flex-wrap items-stretch">
                    <div className="w-1/5 p-6 text-right font-bold">Desc</div>
                    <textarea
                        className="w-4/5 p-6 rounded-r border border-solid border-neutral-300 shadow-md resize-y"
                        name="pdesc"
                        rows="4"
                        value={product.pdesc}
                        onChange={handleChangeProduct}
                    />
                </div>
            </div>

            {/* Price 입력부 */}
            <div className="flex justify-center">
                <div className="relative mb-4 flex w-full flex-wrap items-stretch">
                    <div className="w-1/5 p-6 text-right font-bold">Price</div>
                    <input
                        className="w-4/5 p-6 rounded-r border border-solid border-neutral-300 shadow-md"
                        name="price"
                        type="number"
                        value={product.price}
                        onChange={handleChangeProduct}
                    />
                </div>
            </div>

            {/* Files 첨부부 */}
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

            {/* ADD 버튼부 */}
            <div className="flex justify-end">
                <div className="relative mb-4 flex p-4 flex-wrap items-stretch">
                    <button
                        type="button"
                        className="rounded p-4 w-36 bg-blue-500 text-xl text-white"
                        onClick={handleClickAdd}
                    >
                        ADD
                    </button>
                </div>
            </div>
        </div>
    );
}
export default AddComponent;