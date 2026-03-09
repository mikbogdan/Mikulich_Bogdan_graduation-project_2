import { useCallback } from "react";
import { useLoginMutation, type LoginArgs } from "../../app/services/usersApi";
import { isAuthUser, userId } from "../../services/AuthStorage";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { setIsAuth } from "../../app/isAuthSlice";
import { appRoutes } from "../../routes";

export const useLogin = () => {
  const dispatch = useDispatch();
  const [login] = useLoginMutation();
  const navigate = useNavigate();

  const loginFetch = useCallback(
    async ({ email, password }: LoginArgs) => {
      try {
        const result = await login({
          email,
          password,
        }).unwrap();

        isAuthUser.save(result.success);
        userId.save(String(result.userId));

        dispatch(setIsAuth(true));
        navigate(appRoutes.home());
      } catch (error) {
        console.error(error);
        throw error;
      }
    },
    [login, navigate, dispatch],
  );

  return loginFetch;
};
