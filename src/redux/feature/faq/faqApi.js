import { baseApi } from "../../api/baseApi";

const faqApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
 
    getAllFaqs: builder.query({
      query: (params) => ({
        url: "/faq/allFaq",
        method: "GET",
        params: params,
      }),
      providesTags: ["FAQ"],
    }),

    createFaq: builder.mutation({
      query: (data) => ({
        url: "/faq/create-faq",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["FAQ"],
    }),

    updateFaq: builder.mutation({
      query: ({ id, data }) => ({
        url: `/faq/update-faq/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["FAQ"],
    }),
   
    deleteFaq: builder.mutation({
      query: (id) => ({
        url: `/faq/delete-faq/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["FAQ"],
    }),
  }),
});

export const { 
    useGetAllFaqsQuery, 
    useCreateFaqMutation, 
    useUpdateFaqMutation, 
    useDeleteFaqMutation 
} = faqApi;