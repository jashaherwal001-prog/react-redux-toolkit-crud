import {createSlice,createAsyncThunk} from "@reduxjs/toolkit";
//create Action
export const createUser=createAsyncThunk("createUser",async(data,{rejectWithValue})=>{
    const response =await fetch("https://6b06a99557fa1297bb55fc47.mockapi.io/crud",{
        method:"POST",
        headers:{
            "Content-Type":"application/json",
        },
        body:JSON.stringify(data)
    });
    try {
        const result= await response.json();
        return result;
    } catch (error) {
        return rejectWithValue(error);
    }
})
//read action
export const showUser=createAsyncThunk("showUser",async(data,{rejectWithValue})=>{
    const response =await fetch("https://6b06a99557fa1297bb55fc47.mockapi.io/crud");
    try {
        const result= await response.json();
        return result;
    } catch (error) {
        return rejectWithValue(error);
    }
})
//delete action
export const deleteUser=createAsyncThunk("deleteUser",async(id,{rejectWithValue})=>{
    const response =await fetch(`https://6b06a99557fa1297bb55fc47.mockapi.io/crud/${id}`,{method: "DELETE"});
    try {
        const result= await response.json();
        return result;
    } catch (error) {
        return rejectWithValue(error);
    }
})
//Update Action
export const updateUser=createAsyncThunk("updateUser",async(data,{rejectWithValue})=>{
  console.log(data);
    const response =await fetch(`https://6b06a99557fa1297bb55fc47.mockapi.io/crud/${data.id}`,{
        method:"PUT",
        headers:{
            "Content-Type":"application/json",
        },
        body:JSON.stringify(data)
    });
    try {
        const result= await response.json();
        return result;
    } catch (error) {
        return rejectWithValue(error);
    }
})




export const userDetail=createSlice({
    name:"userDetail",
    initialState :{
        users:[],
        loading:false,
        error:null,
        searchData:[]
    },
    reducers:{
      searchUser:(state,action)=>{
        console.log(action.payload);
        state.searchData=action.payload;
      }
    },
    extraReducers: (builder) => {
    builder
      .addCase(createUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users.push(action.payload);
      })
      .addCase(createUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })
      .addCase(showUser.pending,(state,action)=>{
        state.loading=true;
        state.error=null;
      })
      .addCase(showUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users=action.payload;
      })
      .addCase(showUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message;
      })
       .addCase(deleteUser.pending,(state,action)=>{
        state.loading=true;
        state.error=null;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.loading = false;
        // state.users=action.payload;
        const {id}=action.payload;
        if(id){
          state.users=state.users.filter((ele)=>ele.id !==id);
        }
        console.log("delete action",action.payload);
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message;
      })
      .addCase(updateUser.pending,(state,action)=>{
        state.loading=true;
        state.error=null;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.loading = false;
        // state.users=action.payload;
        state.users=state.users.map((ele)=>{
          ele.id === action.payload.id ?action.payload : ele
        })
        console.log("delete action",action.payload);
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message;
      })
    
  },
})

export const {searchUser}=userDetail.actions;
export default userDetail.reducer;