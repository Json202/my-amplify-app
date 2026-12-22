import { useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom"
import { getAccessToken, getMemberWithAccessToken } from "../../api/kakaoApi";
import { useDispatch } from "react-redux";
import { login } from "../../slices/loginSlice";
import useCustomLogin from "../../hooks/useCustomLogin";

const KakaoRedirectPage = () =>{
    const [searchParams] = useSearchParams();

    const authCode = searchParams.get("code")

    const isCalled = useRef(false)

    const dispatch = useDispatch()

    const {moveToPath} = useCustomLogin()
     useEffect(() => {
        if (authCode && !isCalled.current) {
            isCalled.current = true;

            getAccessToken(authCode)
                .then(data => {
                    console.log("토큰 발급 성공: ", data);

                    getMemberWithAccessToken(data).then(memberInfo =>{
                        console.log("-----------------")
                        console.log(memberInfo)
                        dispatch(login(memberInfo))

                        if(memberInfo && !memberInfo.social){//소셜 회원이 아니라면
                            moveToPath("/")
                        }else{
                            moveToPath("/member/modify")//비번수정으로
                        }
                    })
                })
                .catch(error => {
                    console.error("토큰 에러: ", error)
                });
        }
    }, [authCode]);
    // useEffect(()=>{
    //     getAccessToken(authCode).then(data =>{
    //         console.log(data)
    //     })
    // },[authCode])
    return(
        <div>
            <div>
                Kakao Login Redirect
            </div>
            <div>
                {authCode}
            </div>
        </div>
    );
}
export default KakaoRedirectPage;