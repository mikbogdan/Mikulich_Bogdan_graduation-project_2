import { Box, IconButton, Typography, Slider, Avatar } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import SkipPreviousIcon from "@mui/icons-material/SkipPrevious";
import SkipNextIcon from "@mui/icons-material/SkipNext";
import type { ITrack } from "../../entity";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { isAuthSelector } from "../../app/isAuthSlice";
import {
  useAddToFavoritesMutation,
  useCheckFavoriteQuery,
} from "../../app/services/tracksApi";
import { userId } from "../../services/AuthStorage";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";

interface PlayerProps {
  track_value: ITrack;
  isPlaying: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrev: () => void;
}

function formatTime(seconds: number): string {
  if (!seconds || isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

const Player = ({
  track_value,
  isPlaying,
  onPlayPause,
  onNext,
  onPrev,
}: PlayerProps) => {
  const { id, track_name, author, cover, track } = track_value;

  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const isAuth = useSelector(isAuthSelector);
  const [addToFavorites, { isLoading: isAdding }] = useAddToFavoritesMutation();

  const { data, refetch } = useCheckFavoriteQuery(
    { track_id: id, user_id: Number(userId.load()) },
    { skip: !isAuth },
  );

  const isFavoriteStatus = data?.isFavorite || false;

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((e) => console.error("Play error:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
    };

    const handleEnded = () => {
      onNext();
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [track, onNext]);

  const handleSeek = (_: Event, newValue: number | number[]) => {
    if (audioRef.current) {
      const time = Number(newValue);
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleAddToFavorites = async () => {
    const userIdValue = Number(userId.load()) || 0;
    if (userIdValue === 0) {
      console.log("ID пользователя не найден");
      return;
    }

    try {
      await addToFavorites({
        user_id: userIdValue,
        track_id: id,
      }).unwrap();

      refetch();
    } catch (err) {
      alert("Ошибка при добавлении");
    }
  };

  return (
    <Box
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        height: 90,
        backgroundColor: "var(--primary)",
        borderTop: "1px solid #333",
        display: "flex",
        alignItems: "center",
        px: 3,
        zIndex: 1300,
        backdropFilter: "blur(10px)",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", flex: 1 }}>
        <Avatar
          src={cover}
          variant="square"
          sx={{ width: 56, height: 56, mr: 2, borderRadius: 1 }}
        />
        <Box>
          <Typography variant="subtitle1" noWrap sx={{ color: "white" }}>
            {track_name}
          </Typography>
          <Typography variant="body2" noWrap sx={{ color: "text.secondary" }}>
            {author}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <IconButton onClick={onPrev} sx={{ color: "white" }}>
          <SkipPreviousIcon />
        </IconButton>

        <IconButton
          onClick={onPlayPause}
          sx={{
            color: "white",
            backgroundColor: "var(--primary)",
            "&:hover": { backgroundColor: "var(--primary-hover)" },
            width: 48,
            height: 48,
          }}
        >
          {isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
        </IconButton>

        <IconButton onClick={onNext} sx={{ color: "white" }}>
          <SkipNextIcon />
        </IconButton>
      </Box>

      <Box
        sx={{ flex: 2, mx: 4, display: "flex", alignItems: "center", gap: 2 }}
      >
        <Typography
          variant="caption"
          sx={{ color: "var(--primary-contrast)", minWidth: 40 }}
        >
          {formatTime(currentTime)}
        </Typography>

        <Slider
          size="small"
          value={currentTime}
          max={duration || 1}
          onChange={handleSeek}
          aria-label="Прогресс трека"
          sx={{
            color: "var(--primary-contrast)",
            "& .MuiSlider-thumb": { width: 12, height: 12 },
            "& .MuiSlider-rail": { opacity: 0.3 },
          }}
        />

        <Typography
          variant="caption"
          sx={{ color: "var(--primary-contrast)", minWidth: 40 }}
        >
          {formatTime(duration)}
        </Typography>
      </Box>
      {isAuth && (
        <IconButton
          onClick={handleAddToFavorites}
          disabled={isAdding}
          sx={{
            color: isFavoriteStatus ? "red" : "white",
            ml: 2,
          }}
        >
          {isFavoriteStatus ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </IconButton>
      )}
      <audio ref={audioRef} src={track} preload="metadata" />
    </Box>
  );
};

export default Player;
