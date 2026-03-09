import { TextField } from "@mui/material";
import styles from "./style.module.scss";
import { NavLink } from "react-router";
import { appRoutes } from "../../routes";
import ThemeToggleBtn from "../ThemeButton";
import { useDispatch, useSelector } from "react-redux";
import { isAuthSelector } from "../../app/isAuthSlice";
import { useState } from "react";
import ProfileModal from "../ProfileModal";
import { useLazyGetUserDataQuery } from "../../app/services/usersApi";
import type { UserResponce } from "../../app/services/usersApi";
import { userId } from "../../services/AuthStorage";
import { setSearchTerm } from "../../app/searchSlice";

const Header = () => {
  const isAuth = useSelector(isAuthSelector);
  const dispatch = useDispatch();
  const handleSearch = (e: any) => {
    dispatch(setSearchTerm(e.target.value));
  };

  const [openProfile, setOpenProfile] = useState(false);
  const [userData, setUserData] = useState<UserResponce | null>(null);

  const [getUserData, { isLoading }] = useLazyGetUserDataQuery();

  const handleProfileClick = async () => {
    const id = userId.load();

    try {
      const result = await getUserData(id).unwrap();
      setUserData(result);
      setOpenProfile(true);
    } catch (err) {
      console.error("Ошибка загрузки профиля:", err);
    }
  };

  const handleClose = () => {
    setOpenProfile(false);
  };

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <div className={styles.leftPart}>
          <li>
            <a className="fa-solid fa-compact-disc"></a>
          </li>
          <NavLink
            to={appRoutes.home()}
            className={({ isActive }) => (isActive ? styles.active : "")}
          >
            <li>
              <i className="fa-solid fa-house"></i>
            </li>
          </NavLink>

          <li>
            <TextField
              id="outlined-basic"
              label="Outlined"
              variant="outlined"
              size="small"
              // value={}
              onChange={(e) => handleSearch(e)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  "& fieldset": {
                    borderColor: "var(--text)",
                  },
                  "&:hover fieldset": {
                    borderColor: "var(--text)",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "var(--text)",
                  },
                },
                "& .MuiInputLabel-root": {
                  color: "var(--text)",
                  "&.Mui-focused": {
                    color: "var(--text)",
                  },
                },
                "& .MuiInputBase-input": {
                  color: "var(--text)",
                },
                "& .MuiFormHelperText-root.Mui-error": {
                  color: "#ff5252",
                },
              }}
            />
          </li>
        </div>
        <div className={styles.rightPart}>
          {!isAuth && (
            <>
              <NavLink
                to={appRoutes.signUp()}
                className={({ isActive }) => (isActive ? styles.active : "")}
              >
                <li>Регистрация</li>
              </NavLink>
              <NavLink
                to={appRoutes.signIn()}
                className={({ isActive }) => (isActive ? styles.active : "")}
              >
                <li>Вход</li>
              </NavLink>
            </>
          )}
          <ThemeToggleBtn />
          {isAuth && (
            <>
              <NavLink
                to={appRoutes.addSong()}
                className={({ isActive }) => (isActive ? styles.active : "")}
              >
                <li>
                  <i className="fa-solid fa-plus"></i>
                </li>
              </NavLink>
              <li onClick={handleProfileClick}>
                <a className="fa-solid fa-user"></a>
              </li>
            </>
          )}
        </div>
      </div>
      <ProfileModal
        open={openProfile}
        onClose={handleClose}
        userData={userData}
        isLoading={isLoading}
      />
    </nav>
  );
};

export default Header;
