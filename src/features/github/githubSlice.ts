import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { githubApi } from './githubApi'
import type { GithubState } from '@/types/github.types'

// Initial State 

const initialState: GithubState = {
  username: '',
  user: null,
  repos: [],
  events: [],
  userStatus: 'idle',
  reposStatus: 'idle',
  eventsStatus: 'idle',
  error: null,
}

// Async Thunks 

export const fetchUser = createAsyncThunk(
  'github/fetchUser',
  async (username: string, { rejectWithValue }) => {
    try {
      return await githubApi.getUser(username)
    } catch (err) {
      return rejectWithValue((err as Error).message)
    }
  }
)

export const fetchRepos = createAsyncThunk(
  'github/fetchRepos',
  async (username: string, { rejectWithValue }) => {
    try {
      return await githubApi.getRepos(username)
    } catch (err) {
      return rejectWithValue((err as Error).message)
    }
  }
)

export const fetchEvents = createAsyncThunk(
  'github/fetchEvents',
  async (username: string, { rejectWithValue }) => {
    try {
      return await githubApi.getEvents(username)
    } catch (err) {
      return rejectWithValue((err as Error).message)
    }
  }
)

// Convenience thunk — fires all three in parallel
export const fetchAllGithubData = createAsyncThunk(
  'github/fetchAll',
  async (username: string, { dispatch }) => {
    await Promise.all([
      dispatch(fetchUser(username)),
      dispatch(fetchRepos(username)),
      dispatch(fetchEvents(username)),
    ])
  }
)

// Slice 

const githubSlice = createSlice({
  name: 'github',
  initialState,
  reducers: {
    setUsername(state, action: PayloadAction<string>) {
      state.username = action.payload
    },
    resetState() {
      return initialState
    },
  },
  extraReducers: (builder) => {
    // fetchUser
    builder
      .addCase(fetchUser.pending, (state) => {
        state.userStatus = 'loading'
        state.error = null
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.userStatus = 'succeeded'
        state.user = action.payload
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.userStatus = 'failed'
        state.error = action.payload as string
      })

    // fetchRepos
    builder
      .addCase(fetchRepos.pending, (state) => {
        state.reposStatus = 'loading'
      })
      .addCase(fetchRepos.fulfilled, (state, action) => {
        state.reposStatus = 'succeeded'
        // Filter out forked repos for cleaner analytics
        state.repos = action.payload.filter((r) => !r.fork)
      })
      .addCase(fetchRepos.rejected, (state, action) => {
        state.reposStatus = 'failed'
        state.error = action.payload as string
      })

    // fetchEvents
    builder
      .addCase(fetchEvents.pending, (state) => {
        state.eventsStatus = 'loading'
      })
      .addCase(fetchEvents.fulfilled, (state, action) => {
        state.eventsStatus = 'succeeded'
        state.events = action.payload
      })
      .addCase(fetchEvents.rejected, (state, action) => {
        state.eventsStatus = 'failed'
        state.error = action.payload as string
      })
  },
})

export const { setUsername, resetState } = githubSlice.actions
export default githubSlice.reducer
