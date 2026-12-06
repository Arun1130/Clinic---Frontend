import { apiSlice } from '../api/apiSlice';

export const authApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        signupPatient: builder.mutation({
            query: (userData) => ({
                url: '/patients/auth/signup',
                method: 'POST',
                body: userData,
            }),
        }),
        loginPatient: builder.mutation({
            query: (credentials) => ({
                url: '/patients/auth/login',
                method: 'POST',
                body: credentials,
            }),
        }),
    }),
});

export const { useSignupPatientMutation, useLoginPatientMutation } = authApi;