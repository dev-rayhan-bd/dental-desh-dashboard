import { baseApi } from "../../api/baseApi";

const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (data) => ({ url: "/auth/admin/login", method: "POST", body: data }),
    }),
    forgotPassword: builder.mutation({
      query: (data) => ({ url: "/auth/forgotPass", method: "POST", body: data }),
    }),
    verifyOtp: builder.mutation({
      query: (data) => ({ url: "/auth/verifyOtp", method: "POST", body: data }),
    }),
    resetPassword: builder.mutation({
      query: (data) => ({ url: "/auth/resetPass", method: "POST", body: data }),
    }),
    // প্রোফাইল ডেটা দেখার জন্য
    getAdminProfile: builder.query({
      query: () => "/user/profile",
      providesTags: ["user"],
    }),
    // প্রোফাইল এডিট (এখানে FormData ব্যবহার হবে)
    updateAdminProfile: builder.mutation({
      query: (data) => ({
        url: "/user/edit-profile",
        method: "PATCH",
        body: data, // FormData passed from component
      }),
      invalidatesTags: ["user"],
    }),
    changePassword: builder.mutation({
      query: (data) => ({ url: "/auth/changePassword", method: "POST", body: data }),
    }),
  }),
});

export const {
  useLoginMutation,
  useForgotPasswordMutation,
  useVerifyOtpMutation,
  useResetPasswordMutation,
  useGetAdminProfileQuery,
  useUpdateAdminProfileMutation,
  useChangePasswordMutation,
} = authApi;