import { useFormik } from "formik";
import * as yup from "yup";
import { Button, TextField } from "@mui/material";
import { useCreateUserMutation } from "../../app/services/usersApi";
import styles from "./style.module.scss";
import { appRoutes } from "../../routes";
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { isAuthUser, userId } from "../../services/AuthStorage";
import { setIsAuth } from "../../app/isAuthSlice";

const validationSchema = yup.object({
  username: yup
    .string()
    .min(5, "Минимум 5 символов!")
    .max(16, "Слишком длинное имя!")
    .required("Обязательное поле!"),
  email: yup.string().email().required("Обязательное поле!"),
  password: yup
    .string()
    .min(5, "Минимум 5 символов!")
    .max(16, "Слишком длинное пароль!")
    .required("Обязательное поле!"),
});

const RegistrationForm = () => {
  const [createUser, { error }] = useCreateUserMutation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const newUser = await createUser({
          ...values,
        }).unwrap();

        isAuthUser.save(newUser.success);
        userId.save(String(newUser.userId));

        dispatch(setIsAuth(true));
        navigate(appRoutes.home());
      } catch (error) {
        alert("Error");
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <TextField
        fullWidth
        size="small"
        margin="normal"
        name={"username"}
        label="Имя пользователя"
        placeholder="Введите имя"
        onChange={formik.handleChange}
        error={formik.touched.username && !!formik.errors.username}
        helperText={formik.touched.username && formik.errors.username}
        sx={{
          "& .MuiOutlinedInput-root": {
            "& fieldset": {
              borderColor: "var(--text-secondary)",
            },
            "&:hover fieldset": {
              borderColor: "var(--text)",
            },
            "&.Mui-focused fieldset": {
              borderColor: "var(--text)",
            },
          },
          "& .MuiInputLabel-root": {
            color: "var(--text-secondary)",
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
      <TextField
        fullWidth
        size="small"
        margin="normal"
        name={"email"}
        label="Почта"
        type="email"
        placeholder="Введите почту"
        onChange={formik.handleChange}
        error={formik.touched.email && !!formik.errors.email}
        helperText={formik.touched.email && formik.errors.email}
        sx={{
          "& .MuiOutlinedInput-root": {
            "& fieldset": {
              borderColor: "var(--text-secondary)",
            },
            "&:hover fieldset": {
              borderColor: "var(--text)",
            },
            "&.Mui-focused fieldset": {
              borderColor: "var(--text)",
            },
          },
          "& .MuiInputLabel-root": {
            color: "var(--text-secondary)",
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
      <TextField
        fullWidth
        size="small"
        margin="normal"
        name={"password"}
        type="password"
        label="Пароль"
        placeholder="Введите пароль"
        onChange={formik.handleChange}
        error={formik.touched.password && !!formik.errors.password}
        helperText={formik.touched.password && formik.errors.password}
        sx={{
          "& .MuiOutlinedInput-root": {
            "& fieldset": {
              borderColor: "var(--text-secondary)",
            },
            "&:hover fieldset": {
              borderColor: "var(--text)",
            },
            "&.Mui-focused fieldset": {
              borderColor: "var(--text)",
            },
          },
          "& .MuiInputLabel-root": {
            color: "var(--text-secondary)",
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

      <Button
        className={styles.color}
        fullWidth
        sx={{
          mt: 3,
          color: "var(--primary)",
          borderColor: "var(--primary)",
          "&:hover": {
            color: "var(--primary-contrast)",
            backgroundColor: "var(--primary-light)",
            borderColor: "var(--primary-light)",
          },
          "&:active": {
            backgroundColor: "var(--primary)",
          },
          borderWidth: 2,
        }}
        variant="outlined"
        type="submit"
      >
        Зарегистрироваться
      </Button>
    </form>
  );
};

export default RegistrationForm;
