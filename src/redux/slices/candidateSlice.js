import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  list: [] // array of { id, name, email, phone, score, summary, responses, startedAt, completedAt }
};

const candidateSlice = createSlice({
  name: 'candidates',
  initialState,
  reducers: {
    addOrUpdateCandidate: {
      reducer(state, action) {
        const c = action.payload;
        const ix = state.list.findIndex(x => x.id === c.id);
        if (ix >= 0) state.list[ix] = c;
        else state.list.push(c);
      },
      prepare(candidate) {
        return {
          payload: { id: candidate.id || nanoid(), ...candidate }
        };
      }
    },
    removeCandidate(state, action) {
      state.list = state.list.filter(c => c.id !== action.payload);
    }
  }
});

export const { addOrUpdateCandidate, removeCandidate } = candidateSlice.actions;
export const candidateReducer = candidateSlice.reducer;
