import { baseApi } from "../../api/baseApi";

const notificationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({

    getNotifications: builder.query({
      query: () => "/notification/my-notifications",
      providesTags: ["Notification"],
    }),

    markAllAsRead: builder.mutation({
      query: () => ({
        url: "/notification/mark-as-read",
        method: "PATCH",
      }),
      invalidatesTags: ["Notification"],
    }),

    markSingleAsRead: builder.mutation({
      query: (id) => ({
        url: `/notification/mark-as-read/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: ["Notification"],
    }),
  }),
});

export const { 
    useGetNotificationsQuery, 
    useMarkAllAsReadMutation, 
    useMarkSingleAsReadMutation 
} = notificationApi;