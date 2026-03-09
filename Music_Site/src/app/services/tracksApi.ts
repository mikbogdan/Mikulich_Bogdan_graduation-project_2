import { createApi } from "@reduxjs/toolkit/query/react";
import type { ITrack } from "../../entity";
import baseQuery from "./baseQuery";

interface GetTracksParams {
  search?: string;
  limit?: number;
  offset?: number;
  ordering?: string;
}

interface GetTracksResponce {
  success: boolean;
  data: ITrack[];
  total: number;
  limit: number;
  offset: number;
  hasMore: boolean;
}

export interface CreateTrackArgs {
  track_name: string;
  author: string;
  track: File | null;
  cover: string;
}

export interface CreateTrackResponce {
  success: boolean;
  message: string;
}

export interface AddFavoritesArgs {
  user_id: number;
  track_id: number;
}

export interface AddFavoritesResponce {
  success: string;
  message: string;
}

export interface CheckFavoritesArgs {
  user_id: number;
  track_id: number;
}

export interface CheckFavoritesResponce {
  success: boolean;
  isFavorite: boolean;
}

export interface GetFavoriteArgs {
  user_id: number;
}

export interface GetFavoriteResponce {
  success: boolean;
  track_ids: number[];
}

export interface GetTracksByIdsResponce {
  success: boolean;
  data: ITrack[];
  total: number;
}

export const tracksApi = createApi({
  reducerPath: "tracksApi",
  baseQuery: baseQuery,
  tagTypes: ["Favorites"],
  endpoints: (builder) => ({
    getTracks: builder.query<GetTracksResponce, GetTracksParams | void>({
      query: (params) => ({
        url: `/tracks.php`,
        params: { limit: 10, ...params },
      }),
    }),
    getTracksById: builder.query<ITrack, string>({
      query: (id) => `/tracks.php/${id}`,
    }),
    createTrack: builder.mutation<CreateTrackResponce, CreateTrackArgs>({
      query: (args) => {
        const formData = new FormData();

        formData.append("track_name", args.track_name);
        formData.append("author", args.author);

        if (args.track) {
          formData.append("track", args.track);
        }

        if (args.cover.trim()) {
          formData.append("cover", args.cover.trim());
        }

        return {
          url: "/tracks.php",
          method: "POST",
          body: formData,
          formData: true,
        };
      },
    }),
    addToFavorites: builder.mutation<AddFavoritesResponce, AddFavoritesArgs>({
      query: (body) => ({
        url: "/saves.php",
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "Favorites" }],
    }),
    checkFavorite: builder.query<CheckFavoritesResponce, CheckFavoritesArgs>({
      query: (data) => ({
        url: "/saves.php/check",
        params: data,
      }),
    }),
    getFavoriteTrackIds: builder.query<GetFavoriteResponce, GetFavoriteArgs>({
      query: (data) => ({
        url: "/saves.php/favorites",
        params: data,
      }),
      providesTags: [{ type: "Favorites" }],
    }),
    getTracksByIds: builder.query<GetTracksByIdsResponce, number[]>({
      query: (ids) => ({
        url: "/tracks.php/by-ids",
        params: { ids: ids.join(",") },
      }),
    }),
  }),
});

export const {
  useGetTracksQuery,
  useGetTracksByIdQuery,
  useCreateTrackMutation,
  useAddToFavoritesMutation,
  useCheckFavoriteQuery,
  useGetTracksByIdsQuery,
  useGetFavoriteTrackIdsQuery,
} = tracksApi;
