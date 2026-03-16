import { Route, Routes } from "react-router";
import IndexGenre from "./features/Genre/components/IndexGenre";
import LandingPage from "./features/home/components/LandingPage";
import EditGenre from "./features/Genre/components/EditGenre";
import CreateGenre from "./features/Genre/components/CreateGenre";
import EditActor from "./features/actors/components/EditActor";
import CreateActor from "./features/actors/components/CreateActor";
import IndexActors from "./features/actors/components/IndexActors";
import EditMovie from "./features/movies/components/EditMovie";
import CreateMovie from "./features/movies/components/CreateMovie";
import IndexCinemas from "./features/cinemas/components/IndexCinemas";
import CreateCinema from "./features/cinemas/components/CreateCinema";
import EditCinema from "./features/cinemas/components/EditCinema";

export default function AppRoutes(){

    return(
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/genre" element={<IndexGenre />} />
            <Route path="/genre/create" element={<CreateGenre />} />
            <Route path="/genre/edit/:id" element={<EditGenre />} />

            <Route path="/actors" element={<IndexActors />} />
            <Route path="/actors/create" element={<CreateActor />} />
            <Route path="/actors/edit/:id" element={<EditActor />} />

            <Route path="/cinemas" element={<IndexCinemas />} />
            <Route path="/cinemas/create" element={<CreateCinema />} />
            <Route path="/cinemas/edit/:id" element={<EditCinema />} />

            <Route path="/movies/create" element={<CreateMovie />} />
            <Route path="/movies/edit/:id" element={<EditMovie />} />
        </Routes>
    ) 
}