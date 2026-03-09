import { createApi } from "@reduxjs/toolkit/query/react";
import baseQuery from "./baseQuery";
import type { IUser } from "../../entity";

interface CreateUser {
  email: string;
  password: string;
  username: string;
}
export interface CreateUserResponce {
  message: string;
  success: string;
  userId: number;
}

export interface LoginArgs {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  success: string;
  userId: number;
}

export interface UserResponce {
  username: string;
  email: string;
}

export const usersApi = createApi({
  reducerPath: "usersApi",
  baseQuery: baseQuery,
  endpoints: (builder) => ({
    // getUsers: builder.query<IUser[], { name: string; age: number }>({
    //   query: () => `/users.php`,
    // }),
    createUser: builder.mutation<CreateUserResponce, CreateUser>({
      query: (user) => {
        const formData = new FormData();

        formData.append("username", user.username);
        formData.append("email", user.email);
        formData.append("password", user.password);

        return {
          url: `/users.php/registration`,
          method: "POST",
          body: formData,
          formData: true,
        };
      },
    }),
    login: builder.mutation<LoginResponse, LoginArgs>({
      query: (user) => {
        const formData = new FormData();

        formData.append("email", user.email);
        formData.append("password", user.password);

        return {
          url: `/users.php/login`,
          method: "POST",
          body: formData,
          formData: true,
        };
      },
    }),
    getUserData: builder.query<UserResponce, string | null>({
      query: (id) => ({
        url: `/users.php/`,
        params: { id },
      }),
    }),
  }),
});

export const {
  useCreateUserMutation,
  useLoginMutation,
  useGetUserDataQuery,
  useLazyGetUserDataQuery,
} = usersApi;
