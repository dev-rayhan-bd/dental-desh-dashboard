import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  // baseUrl: "http://10.10.20.34:5000/api/v1",
  baseUrl: "https://dental-desh.onrender.com/api/v1",
  prepareHeaders: (headers, { getState }) => {

    const token = getState().auth.token;
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: baseQuery,
  tagTypes: ["user","User", "Driver", "Order", "FAQ", "Settings", "Stats"],
  endpoints: () => ({}),
});