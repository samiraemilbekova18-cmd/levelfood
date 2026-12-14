import { useEffect, useState } from 'react'
import './api.css'
import axios from 'axios'

function ApiPage() {

    const [ name, setName ] = useState('')
    const [message, setMessage ] = useState('')
    const [allMessage, setAllmessage] = useState([])

    async function postData() {
        await axios.post('https://study-pract.onrender.com/api/messages', { name, message })
        setName('')
        setMessage('')
        getData()


      
    }
    async function getData() {
        const res = await axios.get('https://study-pract.onrender.com/api/messages')
        setAllmessage(res.data)
    }

    async function deleteData(id) {
        await axios.delete(`https://study-pract.onrender.com/api/messages/${id}`)
        getData()
    }


    useEffect(() => { 
        getData()
    }, [])



    return(
        <div className='api-page'>
            <div className='send'>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder='Введите имя'/>
                <input type="text" value={message}onChange={(e) => setMessage(e.target.value)} placeholder='Сообщение' />
                <button onClick={() => postData()}>Отправить</button>
            </div>
            {
                allMessage.map(item => (
                    <div className='chat'>
                        <b>{item.name}: {item.message}</b>
                        <div>
                            <button onClick={() => deleteData(item._id)}>Удалить</button>
                            <button onClick={() => deleteData(item._id)}>Изменить</button>
                        </div>
                    </div>
                ))
            }
            <div>
            </div>
        </div>
    )
}

export default ApiPage;