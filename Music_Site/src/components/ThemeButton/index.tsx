import type { AppDispatch, RootState } from "../../app/store";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../../app/themeSlice";
import style from "./style.module.scss";

const ThemeToggleBtn = () => {
  const theme = useSelector((state: RootState) => state.theme.value);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <button className={style.btn} onClick={() => dispatch(toggleTheme())}>
      {theme === "light" ? (
        <a className="fa-solid fa-sun"></a>
      ) : (
        <a className="fa-regular fa-moon"></a>
      )}
    </button>
  );
};

export default ThemeToggleBtn;
