import { useEffect, useState } from 'react'
import { initData } from '@tma.js/sdk-react'
import { supabase } from './lib/supabase'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 1. Получаем юзера из Telegram
    initData.restore()
    const tgUser = initData.user()
    
    if (tgUser) {
      setUser(tgUser)
    }

    // 2. Загружаем комнаты из базы данных
    async function fetchRooms() {
      const { data, error } = await supabase
        .from('rooms')
        .select('id, name, budget')
      
      if (error) {
        console.error('Ошибка загрузки комнат:', error)
      } else {
        setRooms(data || [])
      }
      setLoading(false)
    }

    fetchRooms()
  }, [])

  if (loading) {
    return <div style={{ color: 'white', backgroundColor: '#17212b', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>Загрузка данных...</div>
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#17212b',
      color: '#ffffff',
      fontFamily: 'system-ui, sans-serif',
      padding: '20px'
    }}>
      {/* Приветствие */}
      <h1 style={{ fontSize: '24px', marginBottom: '5px' }}>
        Привет, {user?.first_name || 'сотрудник'}!
      </h1>
      <p style={{ color: '#8b9eb0', marginBottom: '30px' }}>Твой объект: ул. Тестовая, д. 1</p>

      {/* Список комнат */}
      <h2 style={{ fontSize: '18px', marginBottom: '15px' }}>Выбери комнату:</h2>
      
      {rooms.length === 0 ? (
        <p style={{ color: '#ff6b6b' }}>Комнаты не найдены (проверь базу данных)</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {rooms.map(room => (
            <div key={room.id} style={{
              backgroundColor: '#232e3c',
              padding: '15px',
              borderRadius: '10px',
              borderLeft: '4px solid #2481cc' // Синяя полоска слева
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 'bold', fontSize: '16px' }}>{room.name}</span>
                <span style={{ color: '#8b9eb0', fontSize: '14px' }}>Бюджет: {room.budget.toLocaleString('ru-RU')} ₽</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App