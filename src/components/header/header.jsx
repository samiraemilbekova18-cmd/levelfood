import './header.css'
import { NavLink } from 'react-router-dom'
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from 'react';
import { MdCancel } from "react-icons/md";


function Header() {

    const [menu, setMenu] = useState(false)


    return(
        <div className='header'>
            <div className='page'>
                <div className='desktop'>
                    <div>LOGO</div>
                    <div className='links'>
                        <NavLink className='link'>Главная</NavLink>
                        <NavLink className='link'>О нас</NavLink>
                        <NavLink className='link'>Контакты</NavLink>
                    </div>
                    <button>Связаться</button>
                </div>
                <div className='mobile'>
                    <div>LOGO</div>
                    <GiHamburgerMenu onClick={()=> setMenu(true)} />    
                    {
                        menu && (
                            <div className='modal'>
                                <MdCancel onClick={()=> setMenu(false)} className='cencel' />
                                <NavLink className='link'>Главная</NavLink>
                                <NavLink className='link'>О нас</NavLink>
                                <NavLink className='link'>Контакты</NavLink>
                            </div>
                        )
                    }    
                </div>
            </div>
        </div>
    )
}

export default Header;