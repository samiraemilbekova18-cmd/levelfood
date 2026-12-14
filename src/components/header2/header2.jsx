import './header2.css'
import logo1 from '../../img/logo1.svg'
import {SlBasket} from "react-icons/sl"
import { NavLink } from 'react-router-dom'

function Header2() {
    return(
        <div className='header2'>
            <NavLink to="/">
                <img src={logo1} alt=''/>
            </NavLink>
            <div className='btn'>
                <NavLink to="/basket">
                    <SlBasket size={30}/>
                </NavLink>
                <button>Сделать заказ</button>
            </div>
        </div>
    )
}

export default Header2;