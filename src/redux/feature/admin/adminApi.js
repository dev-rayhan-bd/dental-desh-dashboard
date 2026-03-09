import { baseApi } from "../../api/baseApi";

const adminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardStats: builder.query({
      query: (year) => `/admin/dashboard-stats?year=${year || new Date().getFullYear()}`,
      providesTags: ["Stats"],
    }),
  }),
});

export const { useGetDashboardStatsQuery } = adminApi;