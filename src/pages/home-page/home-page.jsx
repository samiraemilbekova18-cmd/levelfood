import './home-page.css'
import arrow from '../../img/logo.svg'
import { product } from '../../data'
import Card from '../../components/card/card'
import bat from '../../img/mei.png'
import tez from '../../img/mei2.png'
import oop from '../../img/mei3.png'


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
        <div className=''>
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
            <div className='about'>
                <h3>Ваше лучшее мясо - здесь!</h3>
                <div className='text'>
                    <p>Level Food — это синоним премиального качества и <br/>
                     широкого ассортимента мясной продукции. Мы гордимся <br/>
                     тем, что предлагаем нашим клиентам только лучшее мясо, <br/>
                     соответствующее высочайшим стандартам. Каждый продукт<br/>
                     проходит строгий контроль качества, чтобы вы могли быть <br/>
                     уверены в его свежести, вкусе и пользе.</p>
                     <img src={bat} alt="" />
                </div>
                <div className='colum'>
                    <img className=' colum-mii' src={tez} alt=""/>
                    <p> <br/> Разнообразие продукции позволяет удовлетворить запросы
                          <br/> даже самых взыскательных клиентов. Мы предлагаем как 
                          <br/> оптовые поставки для ресторанов и предприятий HoReCa,
                         <br/>так и розничные заказы для частных клиентов. Благодаря  
                        <br/>собственному логистическому парку и складу в Казани, мы  
                            <br/>обеспечиваем быструю доставку и всегда поддерживаем
                                                    <br/> оптимальный запас продукции. 
                     <br/>
                     <br/>
                     Level Food — это не просто поставщик мяса, это гарантия <br/>
                     качества, свежести и высокого сервиса. Мы ценим каждого <br/>
                     клиента и стремимся предложить лучшее, чтобы ваши блюда  <br/>
                                                    всегда были безупречными.</p>
                </div>
                <div className='kilt'>
                    <img src={oop} alt=""/>
                </div>
            </div>

        </div>
          
    )
}

export default HomePage;