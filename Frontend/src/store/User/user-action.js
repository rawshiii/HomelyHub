import { userActions } from "./user-slice";
import { axiosInstance } from "../../utils/axios";

export const getSignup = (user) =>  async(dispatch)=>{
    try{
        dispatch(userActions.getSignupRequest());
        const {data} = await axiosInstance.post("/v1/rent/user/signup", user);
        dispatch(userActions.getSignupDetails(data.user))
    }catch(error){
       dispatch(userActions.getError(error.response?.data?.message || error.message))
    }
}

export const getLogin = (user) =>  async(dispatch)=>{
    try{
        dispatch(userActions.getLoginRequest());
        const {data} = await axiosInstance.post("/v1/rent/user/login", user);
        dispatch(userActions.getLoginDetails(data.user))
    }catch(error){
       dispatch(userActions.getError(error.response?.data?.message || error.message))
    }
}

export const currentUser = () =>  async(dispatch)=>{
    try{
        dispatch(userActions.getCurrentUserRequest());
        const {data} = await axiosInstance.get("/v1/rent/user/me");
        dispatch(userActions.getCurrentUser(data.user))
    }catch{
       dispatch(userActions.getLogout(null))
    }
}


export const updateUser = (updatedFields) => async (dispatch) => {
    try {
        dispatch(userActions.getUpdateUserRequest());

        await axiosInstance.patch("/v1/rent/user/updateMe", updatedFields);

        const { data } = await axiosInstance.get("/v1/rent/user/me");

        dispatch(userActions.getCurrentUser(data.user));

        return true;
    } catch (error) {
        dispatch(
            userActions.getError(
                error.response?.data?.message || error.message
            )
        );

        return false;
    }
};



export const forgotPassword = (email) => async(dispatch) =>{
    try{
        dispatch(userActions.getPasswordRequest());
        await axiosInstance.post("/v1/rent/user/forgotPassword", {email});
        dispatch(userActions.getPasswordSuccess(true));
        return true;
    }catch(error){
        dispatch(userActions.getError(error.response?.data?.message || error.response?.data?.error || error.message));
        return false;
    }
}

export const resetPassword = (repassword,token) => async(dispatch)=>{
    try{
        dispatch(userActions.getPasswordRequest());
        await axiosInstance.patch(`/v1/rent/user/resetPassword/${token}`, repassword);
        dispatch(userActions.getPasswordSuccess(true));
        return true;
    } catch(error){
        dispatch(userActions.getError(error.response?.data?.message || error.response?.data?.error || error.message));
        return false;
    }
}


export const updatePassword = (passwords) =>  async(dispatch)=>{
    try{
        dispatch(userActions.getPasswordRequest());
        await axiosInstance.patch("/v1/rent/user/updateMyPassword",passwords);
        dispatch(userActions.getPasswordSuccess(true));
        return true;
    }catch(error){
       dispatch(userActions.getError(error.response?.data?.message || error.message));
       return false;
    }
}

export const logout =() => async(dispatch) =>{
    try{
        await axiosInstance.get("/v1/rent/user/logout");
        dispatch(userActions.getLogout(null))

    } catch(error){
        dispatch(userActions.getError(error.response?.data?.message || error.message))
    }
}
