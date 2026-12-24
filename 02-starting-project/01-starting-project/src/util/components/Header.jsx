import image from '../../assets/investment-calculator-logo.png'
import '../../index.css';

export default function Header(){
    return(
        <header id = "header">
            <img src = {image} alt = "Logo of Investment Should be here" className="logo"/>
            <h1>Investment Calculator</h1>
        </header>
    );
}
