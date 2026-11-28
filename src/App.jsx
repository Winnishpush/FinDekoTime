import { useEffect, useState } from 'react'
import { initData, useComputed } from '@tma.js/sdk-react'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [status, setStatus] = useState('Загрузка...')

  // Получаем данные пользователя из SDK
  const tgUser = useComputed(initData.user)

  useEffect(() => {
    if (tgUser) {
      setUser(tgUser)
      setStatus('Привет, ' + (tgUser.first_name || 'друг') + '!')
    } else {
      // Если мы в браузере, показываем заглушку
      setUser({ first_name: 'Разработчик', username: 'dev' })
      setStatus('Тестовый режим (не в Telegram)')
    }
  }, [tgUser])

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