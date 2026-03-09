import { Box } from "@mui/material";
import RegistrationForm from "../../components/RegistrationForm";
import Title from "../../components/Title";

const SignUp = () => {
  return (
    <Box
      sx={{
        maxWidth: 500,
        mx: "auto",
        p: 4,
      }}
    >
      <Title title="Регистрация" variant="h1"></Title>

      <RegistrationForm />
    </Box>
  );
};

export default SignUp;
