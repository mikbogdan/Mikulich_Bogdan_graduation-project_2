export interface ITrack {
  readonly id: number;
  track_name: string;
  author: string;
  track: string;
  cover: string;
  track_duration: number;
}

export interface IUser {
  id: number;
  username: string;
  email: string;
}
