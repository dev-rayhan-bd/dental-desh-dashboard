import { baseApi } from "../../api/baseApi";

const managementApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllUsers: builder.query({
      query: (params) => ({ url: "/user/all", params }),
      providesTags: ["User"],
    }),
    getAllDrivers: builder.query({
      query: (params) => ({ url: "/rider/all", params }),
      providesTags: ["Driver"],
    }),
    blockUser: builder.mutation({
      query: ({ id, status }) => ({
        url: `/user/block-user/${id}`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["User", "Driver"],
    }),
  }),
});

export const { 
  useGetAllUsersQuery, 
  useGetAllDriversQuery, 
  useBlockUserMutation 
} = managementApi;