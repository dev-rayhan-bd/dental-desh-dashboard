import { baseApi } from "../../api/baseApi";

const managementApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({

    getAllUsers: builder.query({
      query: (params) => ({
        url: "/user/all",
        method: "GET",
        params: params, // { page, limit, search, role: 'user' }
      }),
      providesTags: ["User"],
    }),

    toggleBlockUser: builder.mutation({
      query: ({ id, status }) => ({
        url: `/user/block-user/${id}`,
        method: "PATCH",
        body: { status }, // status: 'blocked' or 'in-progress'
      }),
      invalidatesTags: ["User","Driver"],
    }),
  
    deleteUser: builder.mutation({
      query: (id) => ({
        url: `/user/delete-user/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User","Driver"],
    }),
       getSingleUser: builder.query({
      query: (id) => ({
        url: `/user/single/${id}`,
        method: "GET",
      }),
      providesTags: ["User"],
    }),
        getAllDrivers: builder.query({
      query: (params) => ({
        url: "/rider/all",
        method: "GET",
        params: params, // { search, vehicleType, isAvailable, page }
      }),
      providesTags: ["Driver"],
    }),

    getSingleDriver: builder.query({
      query: (id) => ({
        url: `/rider/single/${id}`,
        method: "GET",
      }),
      providesTags: ["Driver"],
    }),
        approveRider: builder.mutation({
      query: (id) => ({
        url: `/admin/approve-rider/${id}`,
        method: "PATCH",
      }),
  
      invalidatesTags: ["Driver", "User"], 
    }),
  }),
});

export const { 
  useGetAllUsersQuery, 
  useToggleBlockUserMutation, 
  useDeleteUserMutation ,useGetSingleUserQuery,useGetAllDriversQuery,useGetSingleDriverQuery,useApproveRiderMutation
} = managementApi;