import { Box } from "@mui/material";
import type { ITrack } from "../../entity";
import styles from "./style.module.scss";
import { useRef, useState } from "react";

interface SongProps {
  song: ITrack;
  number?: number;
  onPlay: () => void;
  isPlaying: boolean;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

const Song = ({ song, number = 1, onPlay, isPlaying }: SongProps) => {
  const { id, track_name, track, author, cover, track_duration } = song;

  return (
    <tr
      data-id={id}
      className={styles.wrap}
      onClick={onPlay}
      style={{ cursor: "pointer" }}
    >
      <td>{number}</td>
      <td>
        <div className={styles.cover}>
          <img src={cover} alt="" />
        </div>
      </td>
      <td>{track_name}</td>
      <td>{author}</td>
      <td>{formatDuration(track_duration)}</td>
    </tr>
  );
};

export default Song;
