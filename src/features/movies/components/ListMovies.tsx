import type Movie from "../models/movie.models";
import SingleMovie from "./SingleMovie";
import styles from "./ListMovies.module.css";
import GenericList from "../../../components/GenericList";

export  default function ListMovies(props: ListMoviesProps) {

    return(
        <GenericList<Movie> list={props.movies} emptyListUI={<>No hay peliculas para mostrar</>} >
            <div className={styles.div}>
                {props.movies?.map(movie => <SingleMovie key = {movie.id} movie={movie} />)}
            </div>
        </GenericList>
    )
    
}

interface ListMoviesProps {
    movies? : Movie[];
}