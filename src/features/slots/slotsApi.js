import { apiSlice } from '../api/apiSlice';

export const slotsApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getAvailableSlots: builder.query({
            query: () => '/slots?status=available',
            providesTags: ['Slots'],
        }),
        getSlotsByStatus: builder.query({
            query: (status) => `/slots?status=${status}`,
            providesTags: (result, error, status) =>
                status === 'booked' ? ['Bookings', 'Slots'] : ['Slots'],
        }),
        bookSlot: builder.mutation({
            query: (slotId) => ({
                url: `/slots/${slotId}/book`,
                method: 'POST',
            }),
            invalidatesTags: ['Slots', 'Bookings'],
        }),
        getMyBookings: builder.query({
            query: () => '/slots/my-bookings',
            providesTags: ['Bookings'],
        }),
        cancelSlot: builder.mutation({
            query: (slotId) => ({
                url: `/slots/${slotId}/cancel`,
                method: 'POST',
            }),
            invalidatesTags: ['Slots', 'Bookings'],
        }),
        clearAllBookedSlots: builder.mutation({
            query: () => ({
                url: '/slots/cancel-all',
                method: 'POST',
            }),
            invalidatesTags: ['Slots', 'Bookings'],
        }),
    }),
});

export const {
    useGetAvailableSlotsQuery,
    useGetSlotsByStatusQuery,
    useBookSlotMutation,
    useGetMyBookingsQuery,
    useCancelSlotMutation,
    useClearAllBookedSlotsMutation,
} = slotsApi;