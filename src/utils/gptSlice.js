import { createSlice } from "@reduxjs/toolkit";

const gptSlice= createSlice({
    name:"gpt",
    initialState:{
        showGptSearch:false,
        gptSearchResults: null,
    },
    reducers:{
        toggleGptSearchView:(state)=>{
            state.showGptSearch=!state.showGptSearch;
        },
        addGptSearchResults:(state,action)=>{
            state.gptSearchResults=action.payload;
        }
    }
});

export const {addGptSearchResults,toggleGptSearchView}= gptSlice.actions;

export default gptSlice.reducer;