import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../api/mockApi";   
export const fetchCourses = createAsyncThunk("courses/fetchAll",async()=>{
    const res =await api.fetchCourses();
    return res;
});

export const fetchCourse= createAsyncThunk("courses/fetchById",async(id)=>{
    const res = await api.fetchCourseById(id);
    return res;

});

const courseSlice = createSlice({
    name:"courses",
    initialState:{
        list:[],
        selected:null,
        status:'idle',
        error:null
    },

    reducers:{

        markLessonComplete(state,action){
            const {courseId,lessonId}=action.payload;

            if(!state.selected || state.selected.id !== courseId)return; 
            state.selected.lessons = state.selected.lessons.map(l=>l.id ===lessonId ? 
                {...l,completed:true}:l )
        
    },
},
extraReducers: (builder) => {
    builder
        // Fetch ALL courses → updates list
        .addCase(fetchCourses.pending, (s) => {
            s.status = "loading";
        })
        .addCase(fetchCourses.fulfilled, (s, a) => {
            s.status = "succeeded";
            s.list = a.payload;
        })
        .addCase(fetchCourses.rejected, (s, a) => {
            s.status = "failed";
            s.error = a.error.message;
        })

        // Fetch SINGLE COURSE → updates selected
        .addCase(fetchCourse.pending, (s) => {
            s.status = "loading";
        })
        .addCase(fetchCourse.fulfilled, (s, a) => {
            s.status = "succeeded";
            s.selected = a.payload;   // ✔ correct
        })
        .addCase(fetchCourse.rejected, (s, a) => {
            s.status = "failed";
            s.error = a.error.message;
        });
}
}
)

export const {markLessonComplete} = courseSlice.actions;
export default courseSlice.reducer;