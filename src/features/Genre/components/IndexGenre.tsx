import { useNavigate } from "react-router";
import Button from "../../../components/Button";

export default function IndexGenre() {

    const navigate = useNavigate();

    return(
        <>
            <h3>Genre</h3>
            <Button onClick={() => navigate('/genre/create')}>Create Genre</Button>
        </>  
    )
}