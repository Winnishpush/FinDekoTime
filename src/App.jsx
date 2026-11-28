import { useEffect, useState } from 'react'
import { initData } from '@tma.js/sdk-react'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [status, setStatus] = useState('Загрузка...')

  useEffect(() => {
    // Восстанавливаем данные из Telegram
    initData.restore()

    // Получаем пользователя
    const tgUser = initData.user()

    if (tgUser) {
      setUser(tgUser)
      setStatus('Привет, ' + (tgUser.first_name || 'друг') + '!')
    } else {
      setUser({ first_name: 'Разработчик', username: 'dev' })
      setStatus('Тестовый режим (не в Telegram)')
    }
  }, [])

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', minHeight: '100vh', backgroundColor: '#17212b',
      color: '#ffffff', fontFamily: 'system-ui, sans-serif', textAlign: 'center', padding: '20px'
    }}>
      <h1 style={{ fontSize: '24px', marginBottom: '10px' }}>{status}</h1>
      <p style={{ color: '#8b9eb0' }}>Учёт времени на объектах</p>
      
      {user && (
        <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#232e3c', borderRadius: '10px' }}>
          <p>Твой ID: {user.id || 'неизвестно'}</p>
          <p>Username: @{user.username || 'нет'}</p>
        </div>
      )}
    </div>
  )
}

export default App