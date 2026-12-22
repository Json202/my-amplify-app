import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { loginPost } from "../api/memberApi"
import { getCookie, removeCookie, setCookie } from "../util/cookieUtil"

const initState = {email:''}//이 값이 존재하면 로그인 되어있다라고 간주 합니다.

const loadMemberCookie =()=>{
    const memberInfo = getCookie("member");

    //닉네임 처리합니다.
    if(memberInfo && memberInfo.nickname){
        memberInfo.nickname = decodeURI(memberInfo.nickname)
    }
    return memberInfo
}

//비동기 통신을 이용해서 결과를 처리 하도록 합니다.
export const loginPostAsync = createAsyncThunk('loginPostAsync', (param)=>{
    return loginPost(param)
})
const loginSlice = createSlice({
    name:'LoginSlice',
    initialState: loadMemberCookie() ||  initState,
    reducers:{
        login: (state, action)=>{
            console.log("login.....")
            const data = action.payload;
            setCookie("member", JSON.stringify(data),1)
            return{email:data.email}
        },
        logout: (state, action)=>{
            console.log("logout......")
            removeCookie("member")
            return{...initState}
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(loginPostAsync.fulfilled, (state, action)=>{
            console.log("fullfilled")

            const payload = action.payload;

            //여기까지 로직이 흐른다는 건, 정상적인 로그인 처리가 완료 되었다는 뜻..
            //여기서 쿠키를 생성합니다.

            if(!payload.error){
                setCookie("member", JSON.stringify(payload),1)
            }

            return payload;
        })
        .addCase(loginPostAsync.pending, (state, action)=>{
            console.log("pending")
        })
        .addCase(loginPostAsync.rejected, (state, action)=>{
            console.log("rejected")
        })
    }

})


export const {login, logout} = loginSlice.actions
export default loginSlice.reducer