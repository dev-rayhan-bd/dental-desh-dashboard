import { baseApi } from "../../api/baseApi";

const orderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    //  (Filters: status, date, range, search)
    getAllOrders: builder.query({
      query: (params) => ({
        url: "/order/all-history",
        method: "GET",
        params: params,
      }),
      providesTags: ["Order"],
    }),

    getSingleOrder: builder.query({
      query: (id) => `/order/details/${id}`,
      providesTags: ["Order"],
    }),
  }),
});

export const { useGetAllOrdersQuery, useGetSingleOrderQuery } = orderApi;