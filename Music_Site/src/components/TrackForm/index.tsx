import { useFormik } from "formik";
import * as Yup from "yup";
import { TextField, Button, Box, Typography, Alert } from "@mui/material";
import { useState } from "react";
import type { ChangeEvent } from "react";
import { useCreateTrackMutation } from "../../app/services/tracksApi";

// Схема валидации
const validationSchema = Yup.object({
  track_name: Yup.string()
    .min(2, "Слишком короткое название")
    .max(150, "Слишком длинное название")
    .required("Обязательное поле"),

  author: Yup.string()
    .min(2, "Слишком короткое имя исполнителя")
    .max(150, "Слишком длинное имя")
    .required("Обязательное поле"),

  track: Yup.mixed<File>()
    .required("Выберите аудиофайл")
    .test("fileSize", "Макс. 200 МБ", (value) =>
      value ? value.size <= 200 * 1024 * 1024 : false,
    )
    .test("fileType", "Только аудио (mp3, wav, flac, ogg, m4a)", (value) => {
      if (!value) return false;
      const ext = value.name.split(".").pop()?.toLowerCase();
      return ["mp3", "wav", "flac", "ogg", "m4a"].includes(ext || "");
    }),

  cover: Yup.string()
    .url("Введите корректную ссылку на изображение")
    .max(500, "Ссылка слишком длинная")
    .required("Обязательное поле"),
});

const TrackForm = () => {
  const [createTrack, { error }] = useCreateTrackMutation();
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const formik = useFormik({
    initialValues: {
      track_name: "",
      author: "",
      track: null as File | null,
      cover: "",
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      setSubmitStatus(null);

      try {
        const result = await createTrack({
          track_name: values.track_name,
          author: values.author,
          track: values.track,
          cover: values.cover,
        }).unwrap();
        if (result.success) {
          setSubmitStatus({
            type: "success",
            message: "Трек успешно загружен!",
          });
        } else {
          setSubmitStatus({
            type: "error",
            message: result.message,
          });
        }
        resetForm();
      } catch (error: any) {
        setSubmitStatus({
          type: "error",
          message: "Неудалось загрузить трек!",
        });
      }
    },
  });

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    formik.setFieldValue("track", file);
  };

  return (
    <form onSubmit={formik.handleSubmit}>
      <TextField
        fullWidth
        size="small"
        margin="normal"
        name="track_name"
        label="Название трека"
        placeholder="Введите название"
        value={formik.values.track_name}
        onChange={formik.handleChange}
        error={formik.touched.track_name && !!formik.errors.track_name}
        helperText={formik.touched.track_name && formik.errors.track_name}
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
        name="author"
        label="Исполнитель"
        placeholder="Введите имя исполнителя"
        value={formik.values.author}
        onChange={formik.handleChange}
        error={formik.touched.author && !!formik.errors.author}
        helperText={formik.touched.author && formik.errors.author}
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

      <Box>
        <input
          id="track-file"
          name="track"
          type="file"
          accept="audio/*"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />
        <label htmlFor="track-file">
          <Button
            variant="outlined"
            component="span"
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
          >
            Выбрать аудиофайл
          </Button>
        </label>

        {formik.values.track && (
          <Typography
            variant="body2"
            sx={{ mt: 1, color: "var(--text-secondary)" }}
          >
            Выбран: {formik.values.track.name}
          </Typography>
        )}

        {formik.touched.track && formik.errors.track && (
          <Typography
            variant="caption"
            color="error"
            sx={{ mt: 0.5, display: "block" }}
          >
            {formik.errors.track as string}
          </Typography>
        )}
      </Box>

      <TextField
        fullWidth
        size="small"
        margin="normal"
        name="cover"
        label="Обложка"
        placeholder="Введите URL изображения"
        value={formik.values.cover}
        onChange={formik.handleChange}
        error={formik.touched.cover && !!formik.errors.cover}
        helperText={formik.touched.cover && formik.errors.cover}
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
        type="submit"
        variant="contained"
        color="primary"
        fullWidth
        disabled={formik.isSubmitting}
        sx={{
          mt: 3,
          color: "var(--primary-contrast)",
          backgroundColor: "var(--primary)",
          borderColor: "var(--primary-light)",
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
      >
        {formik.isSubmitting ? "Загрузка..." : "Загрузить трек"}
      </Button>

      {submitStatus && (
        <Alert
          severity={submitStatus.type}
          sx={{ mt: 3 }}
          onClose={() => setSubmitStatus(null)}
        >
          {submitStatus.message}
        </Alert>
      )}
    </form>
  );
};

export default TrackForm;
