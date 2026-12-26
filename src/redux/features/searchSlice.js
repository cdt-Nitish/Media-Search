import {createSlice} from '@reduxjs/toolkit'

const searchSlice = createSlice({
  name: "search",
  initialState: {
    query: "random",
    activeTab: "photos",
    results: [],
    loading: false,
    error: null,
    page:1,
  },

  reducers: {
    setQuery(state, action) {
        state.query=action.payload;
        state.page=1;
    },
    setActiveTab(state, action) {
        state.activeTab=action.payload;
        state.page=1;
        state.loading=false;
    },
    setResults(state, action) {
          state.results = action.payload;
          state.loading=false;
          state.error=null;
    },
    setLoading(state, action) {
          state.loading = true;
          state.error=null;
    },
    setError(state, action) {
          state.error = action.payload;
          state.loading=false
    },
    clearResults(state){
        state.results=[]
    },
    setPage(state,action){
      console.log(action.payload);
      
      state.page=action.payload;
    }
  },
});

export const {setResults,setQuery,setLoading,setActiveTab,setError,clearResults,setPage}= searchSlice.actions

export default searchSlice.reducer