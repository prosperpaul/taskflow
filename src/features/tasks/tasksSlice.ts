import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface Task {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
}

interface TasksState {
  items: Task[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: TasksState = {
  items: [],
  status: "idle",
  error: null,
};

// API returns lorem ipsum titles, so I swap them out for readable ones
const taskTitles = [
  "Finish project proposal",
  "Reply to client emails",
  "Update website content",
  "Review pull requests",
  "Prepare meeting notes",
  "Fix login page bug",
  "Backup database",
  "Design new logo",
  "Buy groceries",
  "Call the bank",
  "Schedule team meeting",
  "Read documentation",
  "Refactor old code",
  "Plan weekend trip",
  "Submit timesheet",
  "Order new laptop",
  "Write blog post",
  "Renew domain name",
  "Clean up inbox",
  "Practice interview questions",
];

export const fetchTasks = createAsyncThunk<Task[]>(
  "tasks/fetchTasks",
  async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos");
    if (!res.ok) throw new Error("Failed to load tasks");
    const data = (await res.json()) as Task[];
    return data.slice(0, taskTitles.length).map((t, i) => ({
      ...t,
      title: taskTitles[i],
    }));
  }
);

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    toggleTask(state, action: PayloadAction<number>) {
      const task = state.items.find((t) => t.id === action.payload);
      if (task) task.completed = !task.completed;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Something went wrong";
      });
  },
});

export const { toggleTask } = tasksSlice.actions;
export default tasksSlice.reducer;
