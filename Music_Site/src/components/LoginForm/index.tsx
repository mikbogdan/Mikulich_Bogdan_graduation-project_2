import { useFormik } from "formik";
import * as yup from "yup";
import { Button, TextField } from "@mui/material";
import styles from "./style.module.scss";
import { useLogin } from "../../shared/hooks/useLogin";
import { useNavigate } from "react-router";
import { appRoutes } from "../../routes";

const validationSchema = yup.object({
  email: yup.string().email().required("Обязательное поле!"),
  password: yup
    .string()
    .min(5, "Минимум 5 символов!")
    .max(16, "Слишком длинное пароль!")
    .required("Обязательное поле!"),
});

const LoginForm = () => {
  const login = useLogin();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        await login(values);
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
        Войти
      </Button>
    </form>
  );
};

export default LoginForm;
