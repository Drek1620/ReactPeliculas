import { use } from "react";
import Button from "../../../components/Button";
import { useNavigate } from "react-router";

export default function IndexCinemas() {

    const navigate = useNavigate();
    return(
        <>
            <h3>Cinemas</h3>
            <Button onClick={() => navigate('/cinemas/create')}>Create Cinema</Button>
        </>
        
    )
}