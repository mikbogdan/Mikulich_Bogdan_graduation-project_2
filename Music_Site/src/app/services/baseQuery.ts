import { fetchBaseQuery } from "@reduxjs/toolkit/query";

const BASE_URL = "http://localhost/Music_Site/api";

const baseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  prepareHeaders: (headers) => {
    // const token = sessionStorage.getItem("token");
    // if (token) {
    //   headers.set("Authorisation", `Token ${token}`);
    // }
    return headers;
  },
});

export default baseQuery;
