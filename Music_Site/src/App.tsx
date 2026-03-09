import "./App.scss";
import MainPage from "./pages/MainPage";
import Layout from "./Layout";
import AddSong from "./pages/AddSong";
import SignUp from "./pages/SignUp";
import { Route, Routes } from "react-router";
import { appRoutes } from "./routes";
import SignIn from "./pages/SignIn";

function App() {
  return (
    <Layout>
      <Routes>
        <Route index element={<MainPage />} />

        <Route path={appRoutes.signUp()}>
          <Route index element={<SignUp />} />
        </Route>
        <Route path={appRoutes.signIn()}>
          <Route index element={<SignIn />} />
        </Route>

        <Route path={appRoutes.addSong()} element={<AddSong />} />

        <Route path="*" element={<div>Page not found</div>} />
      </Routes>
    </Layout>
  );
}

export default App;
