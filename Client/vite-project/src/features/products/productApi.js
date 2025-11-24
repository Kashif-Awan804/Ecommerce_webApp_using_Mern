import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productApi = createApi({
  reducerPath: "productApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000/api/products/",
    credentials: "include",

    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth?.token;
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),

  endpoints: (builder) => ({
    // Add new product → admin
    addProduct: builder.mutation({
      query: (productData) => ({
        url: "add",
        method: "POST",
        body: productData,
      }),
    }),

    // Get all products
    getProducts: builder.query({
      query: () => "list",
    }),

    // ✅ Get single product by ID
    getSingleProduct: builder.query({
      query: (id) => `${id}`, // Automatically uses baseUrl + id
    }),
  }),
});

// Export hooks
export const { useAddProductMutation, useGetProductsQuery, useGetSingleProductQuery } = productApi;
