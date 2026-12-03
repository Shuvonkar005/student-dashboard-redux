import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchStudentsAPI } from "./studentAPI";

export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchStudentsAPI();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
  {
    // don't start a second request while one is running
    condition: (_, { getState }) => getState().students.status !== "loading",
  }
);

const initialState = {
  list: [],
  status: "idle", // idle | loading | succeeded | failed
  error: null,
  searchTerm: "",
  departmentFilter: "All",
  currentPage: 1,
  editingId: null,
};

const studentSlice = createSlice({
  name: "students",
  initialState,
  reducers: {
    addStudent: {
      reducer(state, action) {
        state.list.unshift(action.payload);
      },
      prepare(student) {
        return { payload: { ...student, id: Date.now() } };
      },
    },
    updateStudent(state, action) {
      const i = state.list.findIndex((s) => s.id === action.payload.id);
      if (i !== -1) state.list[i] = action.payload;
    },
    deleteStudent(state, action) {
      state.list = state.list.filter((s) => s.id !== action.payload);
    },
    setSearchTerm(state, action) {
      state.searchTerm = action.payload;
      state.currentPage = 1;
    },
    setDepartmentFilter(state, action) {
      state.departmentFilter = action.payload;
      state.currentPage = 1;
    },
    setPage(state, action) {
      state.currentPage = action.payload;
    },
    setEditingId(state, action) {
      state.editingId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export const {
  addStudent, updateStudent, deleteStudent,
  setSearchTerm, setDepartmentFilter, setPage, setEditingId,
} = studentSlice.actions;

export default studentSlice.reducer;