import courseReducer from "./courseSlice"
import {configureStore } from "@reduxjs/toolkit"
import  userReducer from "./userSlice" 

export const store = configureStore({
    reducer:{
        courses:courseReducer,
        user:userReducer
    }
})