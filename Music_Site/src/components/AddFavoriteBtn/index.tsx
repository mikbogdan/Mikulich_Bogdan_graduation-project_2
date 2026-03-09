// import { IconButton } from "@mui/material"
// import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
// import FavoriteIcon from '@mui/icons-material/Favorite';
// import { useSelector } from "react-redux";
// import { useAddToFavoritesMutation } from "../../app/services/tracksApi";
// import { isAuthSelector } from "../../app/isAuthSlice";

// const AddFavoriteBtn = () =>{
// const isAuth = useSelector(isAuthSelector);
//   const [addToFavorites, { isLoading }] = useAddToFavoritesMutation();

//     const handleAddToFavorites = async () => {
//     if (!isAuth) {
//       alert('Нужно авторизоваться');
//       return;
//     }

//     const userId = localStorage.getItem('userId') || 0;
//     if (userId === 0) {
//       alert('ID пользователя не найден');
//       return;
//     }

//     try {
//       await addToFavorites({
//         user_id: userId,
//         track_id: track.id,
//       }).unwrap();
//       alert('Трек добавлен в избранное');
//     } catch (err) {
//       alert('Ошибка при добавлении');
//     }
//   };

//     return(
//         <IconButton
//           onClick={handleAddToFavorites}
//           disabled={isLoading}
//           sx={{ color: 'white', ml: 2 }}
//         >
//           {isLoading ? <FavoriteBorderIcon /> : <FavoriteIcon />}
//         </IconButton>
//     )
// }
