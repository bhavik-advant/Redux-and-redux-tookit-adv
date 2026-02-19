import { createSlice } from "@reduxjs/toolkit";

const initialCart = {isCartOpen : false , notification : null}

const uiSlice = createSlice({
    name : 'ui',
    initialState : initialCart,
    reducers :{
        toggle(state){
            state.isCartOpen = !state.isCartOpen;
        },
        showNotification(state ,action){
            state.notification = { 
                status : action.payload.status , 
                title: action.payload.title , 
                message : action.payload.message
            }
        }
}})
export const uiActions = uiSlice.actions;

export default uiSlice.reducer;