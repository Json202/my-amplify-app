import { useParams } from "react-router-dom";
import ReadComponent from "../../components/products/ReadComponent";


const ReadPage = () => {
        // 라우터 파라미터에서 상품 번호(pno)를 추출합니다.
    const { pno } = useParams();

    return (
        <div className="p-4 w-full bg-white">
            <div className="text-3xl font-extrabold">
                Products Read Page
            </div>

            {/* 상세 데이터를 가져와서 보여줄 실질적인 컴포넌트 */}
            <ReadComponent pno={pno}></ReadComponent>
        </div>
    );
};
export default ReadPage;
