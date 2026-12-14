import './card.css'
import { NavLink } from 'react-router-dom';

function Card ({ data }) {
    return(
        <div className='card'>
            <img src={data.img} alt="" />
            <h3>{data.name}</h3>
            <p>{data.dest}</p>
            <h4>{data.price}</h4>
            <div className='btns'>
                <button>Заказать</button>
                <button><NavLink className='link' to={`/detail/${data.id}`}>Подробнее</NavLink></button>
            </div>
        </div>
    )
}

export default Card;