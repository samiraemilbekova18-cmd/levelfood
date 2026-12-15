import './home-page.css'
import arrow from '../../img/logo.svg'
import { product } from '../../data'
import main from '../../img/main.svg'
import img from '../../img/img.svg'
import Card from '../../components/card/card'
  

function HomePage() {

    const blocks = [
        {name:"Профессионализм", dest: "Квалифицированные сотрудники с многолетным опытом работы"},
        {name:"Цена-качество", dest: "Оптимальное соотношение стоимости и качества премиальной продукции"},
        {name:"Опт и розница", dest: "Работаем как с оптовыми поставками, так и с розничной доставкой"},
        {name:"Гарантии", dest: "Долгосрочние гарантии на свежесть и качество продукции"},
        {name:"Особые условия", dest: "Специальные условия для постоянных клиентов и партнеров"},
        {name:"Высокий сервис", dest: "Индивидуальный подход и высокий уровень обслуживания клиентов"},
    ]

    return(
        <div className='home-page'>
            <div className='main'>
                <div>
                    <h1>Level food - ваши качественные поставки премиального мяса</h1>
                    <p>Мы - динамично развивающаяся компания в сфере -
                        ресторанного бизнесе (Horece)
                        с индивидуальным подходом к каждому клиенту</p>
                </div>
                <img src={main} alt=""/>
                <img src={img} alt=""/>
            </div>

            <div className='container-block'>
            {
                blocks.map(item => (
                    <div className='item'>
                        <img src={arrow} alt=""/>
                        <h3>{item.name}</h3>
                        <p>{item.dest}</p>
                    </div>
                ))
            }
            </div>

            <div className='container-card'>
                <div className='card-title'>
                    <h2>Товары</h2>
                    <a href="">Смотреть все</a>
                </div>
 <div className='products'>
                    {
                        product.map(item => <Card data ={item} />) 

                    }
                </div>                
            </div>
            
        </div>
          
    )
}

export default HomePage;