import { Storage } from "./storage";

const IS_AUTH_USER = "auth";
const USER_ID = "userId";

export const userId = new Storage(USER_ID);
export const isAuthUser = new Storage(IS_AUTH_USER);
