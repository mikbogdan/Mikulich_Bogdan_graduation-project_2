import { Box } from "@mui/material";
import LoginForm from "../../components/LoginForm";
import Title from "../../components/Title";

const SignIn = () => {
  return (
    <Box
      sx={{
        maxWidth: 500,
        mx: "auto",
        p: 4,
      }}
    >
      <Title title="Вход" variant="h1"></Title>

      <LoginForm />
    </Box>
  );
};

export default SignIn;
