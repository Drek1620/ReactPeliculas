import { useState, useEffect } from "react";
import ListMovies from "../../movies/components/ListMovies";
import type Movie from "../../movies/models/movie.models";

export default function LandingPage() {
    const [movies, setMovies] = useState<AppState>({});

    useEffect(() => {
    setTimeout(() => {

      const inCinema: Movie[] = [{
            id: 1,
            title: 'Sonic 3',
            poster: 'https://upload.wikimedia.org/wikipedia/en/f/f2/Sonic_the_Hedgehog_3_film_poster.jpg'
        }, {
            id: 2,
            title: 'John Wick: Chapter 4',
            poster: 'https://upload.wikimedia.org/wikipedia/en/d/d0/John_Wick_-_Chapter_4_promotional_poster.jpg'
        }];

        const upcomingReleases: Movie[] = [{
            id: 3,
            title: 'Spider-Man: Far From Home',
            poster: 'https://upload.wikimedia.org/wikipedia/en/b/bd/Spider-Man_Far_From_Home_poster.jpg'
        }];

        setMovies({ inCinema, upcomingReleases });

        }, 1000);
    }, []);

    return (
        <>
            <h3>Peliculas en cartelera</h3>
            <ListMovies movies={movies.inCinema} />
            <h3>Proximos estrenos</h3>
            <ListMovies movies={movies.upcomingReleases} />
        </>
    )
}

interface AppState{
  inCinema?: Movie[];
  upcomingReleases?: Movie[];
}