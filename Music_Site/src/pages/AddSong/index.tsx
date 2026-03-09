import Box from "@mui/material/Box";
import TrackForm from "../../components/TrackForm";
import Title from "../../components/Title";

const AddSong = () => {
  return (
    <Box sx={{ maxWidth: 500, mx: "auto", p: 4 }}>
      <Title title="Загрузить трек" variant="h2" />
      <TrackForm />
    </Box>
  );
};

export default AddSong;
