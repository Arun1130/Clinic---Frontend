import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    patient: JSON.parse(localStorage.getItem('patient')) || null,
    token: localStorage.getItem('token') || null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setCredentials: (state, action) => {
            const { patient, token } = action.payload;
            state.patient = patient;
            state.token = token;
            localStorage.setItem('patient', JSON.stringify(patient));
            localStorage.setItem('token', token);
        },
        logout: (state) => {
            state.patient = null;
            state.token = null;
            localStorage.removeItem('patient');
            localStorage.removeItem('token');
        },
    },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;