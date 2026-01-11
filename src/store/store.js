import { configureStore, createSlice } from '@reduxjs/toolkit';

const zapisaneUlubione = JSON.parse(localStorage.getItem('ulubioneMiasta')) || [];
const zapisanaJednostka = localStorage.getItem('jednostka') || 'C';

const pogodaSlice = createSlice({
  name: 'pogoda',
  initialState: {
    jednostka: zapisanaJednostka,
    ulubione: zapisaneUlubione 
  },
  reducers: {
    zmienJednostke: (state, action) => {
      state.jednostka = action.payload;
      localStorage.setItem('jednostka', action.payload);
    },
    przelaczUlubione: (state, action) => {
      const idMiasta = action.payload;
      if (state.ulubione.includes(idMiasta)) {
        state.ulubione = state.ulubione.filter(id => id !== idMiasta);
      } else {
        state.ulubione.push(idMiasta);
      }
      localStorage.setItem('ulubioneMiasta', JSON.stringify(state.ulubione));
    }
  }
});

export const { zmienJednostke, przelaczUlubione } = pogodaSlice.actions;

export const store = configureStore({
  reducer: {
    pogoda: pogodaSlice.reducer
  }
});