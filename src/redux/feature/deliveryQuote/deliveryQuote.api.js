import { baseApi } from "../../api/baseApi";

const deliveryQuoteApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllQuotes: builder.query({
      query: (params) => ({
        url: "/delivery-quote/all-quotes",
        method: "GET",
        params: params,
      }),
      providesTags: ["DeliveryQuote"],
    }),
    getSingleQuote: builder.query({
  query: (id) => `/delivery-quote/single/${id}`,
  providesTags: ["DeliveryQuote"],
}),
  }),
});

export const { useGetAllQuotesQuery, useGetSingleQuoteQuery } = deliveryQuoteApi;