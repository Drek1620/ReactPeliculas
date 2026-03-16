import type Movie from "../models/movie.models";
import styles from "./SingleMovie.module.css";

export default function SingleMovie(props: SingleMovieProps) {

    const buildLink = () => `/movies/${props.movie.id}`;

    return(
        <div className={styles.div}>
            <a href={buildLink()}>
                <img alt="poster" src={props.movie.poster} />
            </a>
            <p>
                <a href={buildLink()}>{props.movie.title}</a>
            </p>
        </div>
    )
}

interface SingleMovieProps{
    movie: Movie;
}