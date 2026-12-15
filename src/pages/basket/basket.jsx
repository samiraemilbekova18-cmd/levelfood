import './basket.css'


function BasketPage({ basket,DeleteCard }) {
    return(
        <div className='basket'>
            <h2>Корзина</h2>
            <div>
                {
                    basket.map(item =>(
                        <div className='item-basket'>
                            <img src={item.img} alt=""/>
                            <div>
                                <h5>{item.name}</h5>
                                <p>{item.desc}</p>
                                <p>цена: {item.price}</p>
                            </div>
                            <button onClick={() => DeleteCard(item.id)}>Убрать из корзины</button>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default BasketPage;