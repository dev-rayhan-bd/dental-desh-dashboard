import { baseApi } from "../../api/baseApi";

const settingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Privacy Policy
    getPrivacyPolicy: builder.query({
      query: () => "/privacy/retrive",
      providesTags: ["Settings"],
    }),
    updatePrivacyPolicy: builder.mutation({
      query: (data) => ({
        url: "/privacy/create-or-update",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Settings"],
    }),

    // Terms & Conditions
    getTerms: builder.query({
      query: () => "/terms/retrive",
      providesTags: ["Settings"],
    }),
    updateTerms: builder.mutation({
      query: (data) => ({
        url: "/terms/create-or-update",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Settings"],
    }),
  }),
});

export const { 
    useGetPrivacyPolicyQuery, 
    useUpdatePrivacyPolicyMutation,
    useGetTermsQuery,
    useUpdateTermsMutation
} = settingsApi;