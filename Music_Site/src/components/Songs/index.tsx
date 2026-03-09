import Box from "@mui/material/Box";
import styles from "./style.module.scss";
import Song from "../Song";
import type { ITrack } from "../../entity";
import {
  useGetFavoriteTrackIdsQuery,
  useGetTracksByIdsQuery,
  useGetTracksQuery,
} from "../../app/services/tracksApi";
import { useEffect, useState } from "react";
import { CircularProgress, TablePagination, Typography } from "@mui/material";
import Player from "../Player";
import { useSelector } from "react-redux";
import { isAuthSelector } from "../../app/isAuthSlice";
import { userId } from "../../services/AuthStorage";
import TabsButtons from "../TabsButtons/TabsButtons";
import { initialTab } from "../../services/TabsStorage";
import { searchSelector } from "../../app/searchSlice";
import useDebounce from "../../shared/hooks/useDebounce";

const Songs = () => {
  const initialTabValue = initialTab.load();

  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [ordering, setOrdering] = useState<string>("id DESC");
  const [activeTab, setActiveTab] = useState<"all" | "favorites">(
    initialTabValue === "favorites" ? "favorites" : "all",
  );
  const isAuth = useSelector(isAuthSelector);
  const searchTerm = useSelector(searchSelector);
  const userIdValue = { user_id: Number(userId.load()) };
  const [currentTrack, setCurrentTrack] = useState<ITrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const debouncedSearch = useDebounce(searchTerm, 500);

  useEffect(() => {
    initialTab.save(activeTab);
  }, [activeTab]);

  const allTracksQuery = useGetTracksQuery(
    {
      limit,
      offset: page * limit,
      ordering,
      search: debouncedSearch.trim() || undefined,
    },
    { skip: activeTab !== "all" },
  );

  const { data: favoriteIdsData } = useGetFavoriteTrackIdsQuery(userIdValue, {
    skip: !isAuth || activeTab !== "favorites",
  });

  const favoriteIds = favoriteIdsData?.track_ids || [];

  const favoritesQuery = useGetTracksByIdsQuery(favoriteIds, {
    skip: activeTab !== "favorites" || favoriteIds.length === 0,
  });

  const tracks =
    activeTab === "all"
      ? (allTracksQuery.data?.data ?? [])
      : (favoritesQuery.data?.data ?? []);

  const total =
    activeTab === "all" ? (allTracksQuery.data?.total ?? 0) : tracks.length;

  const isLoading =
    activeTab === "all" ? allTracksQuery.isLoading : favoritesQuery.isLoading;

  const playTrack = (track: ITrack) => {
    if (currentTrack?.id === track.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
    }
  };

  return (
    <Box sx={{ mb: 10 }}>
      <TabsButtons onTabChange={setActiveTab} />

      <Box
        sx={{ mt: 2, mb: 3, width: "100%", background: `var(--primary-light)` }}
      >
        {isLoading ? (
          <Box sx={{ textAlign: "center", py: 5 }}>
            <CircularProgress />
          </Box>
        ) : tracks.length === 0 ? (
          <Typography align="center" sx={{ py: 5 }}>
            {activeTab === "favorites"
              ? "У вас пока нет любимых треков"
              : "Треков нет"}
          </Typography>
        ) : (
          <>
            <TablePagination
              component="div"
              count={total}
              page={page}
              onPageChange={(_, number) => setPage(number)}
              rowsPerPageOptions={[5, 10, 15, 20]}
              rowsPerPage={limit}
              onRowsPerPageChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(0);
              }}
              sx={{
                color: `var(--text)`,
              }}
            />
            <table className={styles.table}>
              <thead>
                <tr>
                  <th onClick={() => setOrdering("id DESC")}>№</th>
                  <th>#</th>
                  <th onClick={() => setOrdering("track_name DESC")}>
                    Название
                  </th>
                  <th onClick={() => setOrdering("author DESC")}>
                    Исполнитель
                  </th>
                  <th onClick={() => setOrdering("track_duration DESC")}>
                    <i className="fa-regular fa-clock"></i>
                  </th>
                </tr>
              </thead>
              <tbody>
                {tracks.map((track: ITrack, index: number) => (
                  <Song
                    key={track.id}
                    song={track}
                    number={page * limit + index + 1}
                    onPlay={() => playTrack(track)}
                    isPlaying={currentTrack?.id === track.id && isPlaying}
                  />
                ))}
              </tbody>
            </table>

            {currentTrack && (
              <Player
                track_value={currentTrack}
                isPlaying={isPlaying}
                onPlayPause={() => setIsPlaying(!isPlaying)}
                onNext={() => {
                  const currentIndex = tracks.findIndex(
                    (t) => t.id === currentTrack.id,
                  );
                  const nextTrack = tracks[currentIndex + 1] || tracks[0];
                  setCurrentTrack(nextTrack);
                  setIsPlaying(true);
                }}
                onPrev={() => {
                  const currentIndex = tracks.findIndex(
                    (t) => t.id === currentTrack.id,
                  );
                  const prevTrack =
                    tracks[currentIndex - 1] || tracks[tracks.length - 1];
                  setCurrentTrack(prevTrack);
                  setIsPlaying(true);
                }}
              />
            )}
          </>
        )}
      </Box>
    </Box>
  );
};

export default Songs;
