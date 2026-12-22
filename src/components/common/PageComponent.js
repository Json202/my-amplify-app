const PageComponent = ({ serverData, movePage }) => {
    return (
        <div className="m-6 flex justify-center items-center">
            {/* 1. 이전(Prev) 버튼 */}
            {serverData.prev ? (
                <div
                    className="m-2 p-2 w-16 text-center font-bold text-blue-400 cursor-pointer hover:underline"
                    onClick={() => movePage({ page: serverData.prevPage })}
                >
                    Prev
                </div>
            ) : null}

            {/* 2. 페이지 번호 리스트 */}
            {serverData.pageNumList?.map((pageNum) => (
                <div
                    key={pageNum}
                    className={`m-2 p-2 w-12 text-center rounded shadow-md text-white cursor-pointer transition-colors ${serverData.current === pageNum ? 'bg-gray-500' : 'bg-blue-400 hover:bg-blue-500'
                        }`}
                    onClick={() => movePage({ page: pageNum })}
                >
                    {pageNum}
                </div>
            ))}

            {/* 3. 다음(Next) 버튼 */}
            {serverData.next ? (
                <div
                    className="m-2 p-2 w-16 text-center font-bold text-blue-400 cursor-pointer hover:underline"
                    onClick={() => movePage({ page: serverData.nextPage })}
                >
                    Next
                </div>
            ) : null}
        </div>
    );

}
export default PageComponent;