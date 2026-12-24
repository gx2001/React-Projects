import {Link , useNavigate} from "react-router-dom";


function Homepage(){
    const navigate = useNavigate();

    function navigateHandler(){
        navigate('/products');
    }
    
    return (
        <div>
        <h1>Welcome to the Homepage</h1>
        <p>This is the main page of our application.</p>
            <p>
                Go to : <Link to= "/products">the list of products</Link>
            </p>
            <p>
                <button onClick = {navigateHandler}></button >
            </p>
        </div>
    );
}
export default Homepage;