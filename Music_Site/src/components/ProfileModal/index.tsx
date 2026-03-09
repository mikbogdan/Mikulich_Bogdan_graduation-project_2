import {
  Box,
  Button,
  CircularProgress,
  Divider,
  Modal,
  Typography,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { setIsAuth } from "../../app/isAuthSlice";
import { useNavigate } from "react-router";
import { isAuthUser, userId } from "../../services/AuthStorage";
import type { UserResponce } from "../../app/services/usersApi";

interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
  userData: UserResponce | null;
  isLoading: boolean;
}

const ProfileModal = ({
  open,
  onClose,
  userData,
  isLoading,
}: ProfileModalProps) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const username = userData?.username;
  const email = userData?.email;

  const handleLogout = () => {
    isAuthUser.clear();
    userId.clear();
    dispatch(setIsAuth(false));
    onClose();

    navigate("/");
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 400,
          bgcolor: "var(--card)",
          borderRadius: 2,
          boxShadow: 24,
          p: 3,
          outline: "none",
          color: "var(--text)",
        }}
      >
        {isLoading && <CircularProgress />}
        {userData && (
          <>
            <Typography
              id="profile-modal-title"
              variant="h5"
              component="h2"
              width={"100%"}
              textAlign={"center"}
              gutterBottom
            >
              Профиль
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle1" fontWeight="bold">
                Имя пользователя:
              </Typography>
              <Typography variant="body1" sx={{ mt: 0.5 }}>
                {username}
              </Typography>
            </Box>

            <Box sx={{ mb: 4 }}>
              <Typography variant="subtitle1" fontWeight="bold">
                Email:
              </Typography>
              <Typography variant="body1" sx={{ mt: 0.5 }}>
                {email}
              </Typography>
            </Box>

            <Button
              variant="contained"
              color="error"
              fullWidth
              onClick={handleLogout}
              sx={{ mt: 2 }}
            >
              Выйти
            </Button>
          </>
        )}
      </Box>
    </Modal>
  );
};

export default ProfileModal;
