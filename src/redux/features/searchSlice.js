import {createSlice} from '@reduxjs/toolkit'

const searchSlice = createSlice({
  name: "search",
  initialState: {
    query: "random",
    activeTab: "photos",
    results: [],
    loading: false,
    error: null,
  },

  reducers: {
    setQuery(state, action) {
        state.query=action.payload;
    },
    setActiveTab(state, action) {
        state.activeTab=action.payload;
        state.loading=false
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
    }
  },
});

export const {setResults,setQuery,setLoading,setActiveTab,setError,clearResults}= searchSlice.actions

export default searchSlice.reducer