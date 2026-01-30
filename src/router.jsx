import { Routes, Route } from "react-router-dom";
import AdvancedApi from "./advanced";
import DetailPage from "./DetailPage";
import Commentsapi from "./commentsAPI";
import AlbumsApi from "./albumsAPI";
import TodosApi from "./todosAPI";
import UsersWithPosts from "./usersWithPosts";
import UsersWithPhotos from "./photosAPI";

const RouterComp = () => {
  return (
    <Routes>
      <Route path="/api/:id" element={<DetailPage />} />
      <Route path="/api/advance" element={<AdvancedApi />} />
      <Route path="/api/:photos" element={<UsersWithPhotos />} />
      <Route path="/api/:comments" element={<Commentsapi />} />
      <Route path="/api/:albums" element={<AlbumsApi />} />
      <Route path="/api/:todos" element={<TodosApi />} />
      <Route path="/api/:posts" element={<UsersWithPosts />} />
    </Routes>
  );
};

export default RouterComp;
