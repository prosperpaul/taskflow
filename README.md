# TaskFlow

This is my submission for the frontend assessment. It's a small productivity dashboard built with React, Redux Toolkit and Tailwind, pulling data from JSONPlaceholder.

## How to run it

```
npm install
npm run dev
```

Then open whatever URL Vite shows (usually http://localhost:5173).

## What I built

The dashboard fetches todos and users on load and shows them as cards. Each card shows the title, who it's assigned to, and whether it's done. You can mark a task complete, open it for more details, filter by user, search by title, and switch between all/pending/completed.

I also added:
- a dark mode toggle
- a small summary card at the top with total / completed / pending and a progress bar
- a modal for the task details (shows the user's email, phone, company etc.)

For state I used Redux Toolkit with three slices:
- `tasksSlice` — the todos and the fetch logic
- `usersSlice` — the users
- `uiSlice` — filter, search, dark mode, selected task

I split UI state into its own slice on purpose so the data slices stay clean and only deal with API data.

## What I didn't do

- No persistence. Toggling complete only lives in memory, so refreshing the page resets it. 
- No routing. The task detail opens in a modal instead of a separate page.
- No pagination. The API returns 200 items but I just take the first 20 because 200 cards feels like a lot for a demo. Real app would need pagination or infinite scroll.
- No tests.

## Things I had to figure out

- The JSONPlaceholder titles are lorem ipsum so they look weird. I swap them out for a list of readable task titles inside the thunk just for the demo. The IDs, user assignments and completed flags are still from the real API.
- Tailwind v4 changed how dark mode works. I can't put `darkMode: 'class'` in a config, I have to declare `@custom-variant dark` in CSS file. Took me a bit to figure out why my `dark:` classes weren't applying.
- I went back and forth on where to put the filter state. At first I had it inside `tasksSlice` but it didn't feel right, the user filter has nothing to do with task data, it's a UI choice. Moving it to a separate `uiSlice` made things cleaner.

## File layout

```
src/
  app/
    store.ts        - store setup
    hooks.ts        - typed useAppDispatch / useAppSelector
  features/
    tasks/tasksSlice.ts
    users/usersSlice.ts
    ui/uiSlice.ts
  components/
    Header.tsx
    SummaryCard.tsx
    Filters.tsx
    TaskList.tsx
    TaskCard.tsx
    TaskDetailsModal.tsx
    Skeleton.tsx
  App.tsx
  main.tsx
```

## Approach

I kept the structure simple. App.tsx fires both fetches on mount, the slices handle the loading / success / error states automatically via `createAsyncThunk`, and the components just subscribe to what they need with `useAppSelector`. Filtering happens in `TaskList`, it reads the filter values from Redux and just filters the array inline. No need to overcomplicate it for 20 items.

The cards are presentational and receive `task` and `user` as props instead of pulling from Redux themselves, so they'd be easier to reuse later.

If I had more time I'd add persistence, pagination, and probably extract the API calls into a small `api.ts` file instead of having them inside the thunks.
