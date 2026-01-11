import StarField from './components/StarField'

function App() {
  return (
    <>
      <StarField />
      <div style={{
        position: 'relative',
        zIndex: 1,
        padding: '2rem',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <h1 style={{
          fontSize: '3rem',
          fontWeight: 'bold',
          textAlign: 'center'
        }} className="text-gradient">
          Hii Im Omkar from SSGM
        </h1>
      </div>
    </>
  )
}

export default App
