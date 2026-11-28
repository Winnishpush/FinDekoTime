import { useEffect, useState } from 'react'
import { useLaunchParams } from '@telegram-apps/sdk-react';
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const launchParams = useLaunchParams();
  const [status, setStatus] = useState('Загрузка Telegram...')

  useEffect(() => {
    // Проверяем, открыто ли приложение внутри Telegram
    if (window.Telegram && window.Telegram.WebApp) {
      const tg = window.Telegram.WebApp
      tg.ready() // Сообщаем Telegram, что приложение готово
      tg.expand() // Разворачиваем на весь экран

      // Получаем данные пользователя из Telegram
      const tgUser = launchParams.tgWebAppData?.user || tg.initDataUnsafe?.user

      if (tgUser) {
        setUser(tgUser)
        setStatus('Привет, ' + tgUser.first_name)
      } else {
        setStatus('Пользователь не найден')
      }
    } else {
      // Если мы открыли сайт в обычном браузере (не в Telegram), 
      // показываем заглушку для теста
      setUser({ first_name: 'Разработчик', username: 'dev' })
      setStatus('Тестовый режим (не в Telegram)')
    }
  }, [])

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundColor: '#17212b', // Темный фон в стиле Telegram
      color: '#ffffff',
      fontFamily: 'system-ui, sans-serif',
      textAlign: 'center',
      padding: '20px'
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