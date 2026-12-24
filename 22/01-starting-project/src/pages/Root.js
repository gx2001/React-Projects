import {Outlet} from "react-router-dom";
import MainNavigation from "../components/MainNavigation.js";

function Root(){
    return <>
        <div>
        <MainNavigation/>
        <main>
            <Outlet></Outlet>
        </main>
        </div>
        </>
}

export default Root;