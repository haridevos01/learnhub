import { createSlice } from "@reduxjs/toolkit";

const initialState={
    profile:{
        id:"u1",name:"Guest",enrolled:[]
    },
    progress:{}
};

const userSlice=createSlice({
    name:"user",
    initialState,
    reducers:{
        enrollCourse(state,action){
            const id=action.payload;
            if(!state.profile.enrolled.includes(id))state.profile.enrolled.push(id);

        },
        addNote(state,action){
            const {courseId,lessonId,text}=action.payload;
            state.notes =state.notes || {};
            state.notes[courseId]=state.notes[courseId]||{};
            state.notes[courseId][lessonId]=state.notes[courseId][lessonId] || [];
            state.notes[courseId][lessonId].push({id:Date.now(),text})
        },
        recordProgress(state,action){
            const{courseId,lessonId}=action.payload;
            state.progress[courseId]=state.progress[courseId]||{completed:[]}
            if(!state.progress[courseId].completed.includes(lessonId)){
                state.progress[courseId].completed.push(lessonId);
            }
        }
    }
    }
)

export const {enrollCourse,addNote,recordProgress}=userSlice.actions;
export default userSlice.reducer;