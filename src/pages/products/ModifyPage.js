import React from 'react';
import { useParams } from 'react-router-dom';
import ModifyComponent from './ModifyComponent';


const ModifyPage = () => {
  // URL 파라미터에서 상품 번호(pno)를 추출합니다. (예: /products/modify/33)
  const { pno } = useParams();

  return (
    <div className="p-4 w-full bg-white">
      <div className="text-3xl font-extrabold border-b pb-4">
        Products Modify Page
      </div>
      
      {/* 
        이전 단계에서 완성한 ModifyComponent를 이곳에 배치하고, 
        추출한 pno를 props로 전달하여 해당 상품 정보를 조회·수정하게 합니다.
      */}
      <ModifyComponent pno={pno}/>
    </div>
  );
};

export default ModifyPage;