import { useState } from 'react';
import { Routes, Route, Link, useParams } from 'react-router-dom';
import { pueblos } from './datos';

function ListaPueblos() {
  const [filtro, setFiltro] = useState('Todos');
  const pueblosFiltrados = filtro === 'Todos' ? pueblos : pueblos.filter(p => p.departamento === filtro);

  return (
    <div style={{ padding: '20px', fontFamily: 'Segoe UI, sans-serif', backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <img src="https://upload.wikimedia.org/wikipedia/commons/2/21/Flag_of_Colombia.svg" alt="Bandera de Colombia" style={{ width: '50px', marginBottom: '10px' }} />
        <h1 style={{ color: '#2c3e50', margin: '0' }}>Pueblos Mágicos de Colombia</h1>
      </header>

      <nav style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '40px', flexWrap: 'wrap' }}>
        {['Todos', 'Antioquia', 'Boyacá', 'Bolívar', 'Santander', 'Caldas', 'Quindío', 'Risaralda'].map(dep => (
          <button key={dep} onClick={() => setFiltro(dep)} style={{ padding: '12px 20px', borderRadius: '30px', border: 'none', cursor: 'pointer', fontWeight: 'bold', backgroundColor: filtro === dep ? '#27ae60' : 'white', color: filtro === dep ? 'white' : '#27ae60', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
            {dep}
          </button>
        ))}
      </nav>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px', padding: '10px' }}>
        {pueblosFiltrados.map(pueblo => (
          <Link key={pueblo.id} to={`/pueblo/${pueblo.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div style={{ backgroundColor: 'white', padding: '15px', borderRadius: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', textAlign: 'center', height: '100%', transition: 'transform 0.2s', border: '1px solid #eee', display: 'flex', flexDirection: 'column' }}>
              <img src={pueblo.imagen || "https://via.placeholder.com/300x150?text=Sin+Imagen"} alt={pueblo.nombre} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '15px', marginBottom: '10px' }} />
              <h2 style={{ margin: '0 0 10px 0', color: '#34495e', fontSize: '1.5rem' }}>{pueblo.nombre}</h2>
              <p style={{ color: '#7f8c8d', fontSize: '0.9rem', backgroundColor: '#f0f0f0', display: 'inline-block', padding: '5px 15px', borderRadius: '15px', margin: '0 auto' }}>📍 {pueblo.departamento}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function DetallePueblo() {
  const { id } = useParams();
  const pueblo = pueblos.find(p => p.id === Number(id));

  if (!pueblo) return <div style={{padding: '40px', textAlign: 'center'}}>Pueblo no encontrado</div>;

  return (
    <div style={{ padding: '40px', fontFamily: 'Segoe UI, sans-serif', textAlign: 'center', backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
      
      <Link to="/" style={{ 
        display: 'inline-block', 
        marginBottom: '30px', 
        padding: '12px 30px', 
        backgroundColor: '#27ae60', 
        color: 'white', 
        textDecoration: 'none', 
        borderRadius: '30px', 
        fontWeight: 'bold',
        fontSize: '1rem',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        transition: 'all 0.3s ease'
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.backgroundColor = '#219150';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.backgroundColor = '#27ae60';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
      >
        Volver
      </Link>
      
      <div style={{ maxWidth: '600px', margin: '0 auto', padding: '30px', border: '1px solid #ddd', borderRadius: '20px', backgroundColor: 'white', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
        <img src={pueblo.imagen || "https://via.placeholder.com/600x300?text=Sin+Imagen"} alt={pueblo.nombre} style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '15px', marginBottom: '20px' }} />
        <h1 style={{color: '#2c3e50', marginTop: '0'}}>{pueblo.nombre}</h1>
        <p style={{ fontSize: '1.2rem', color: '#7f8c8d', marginBottom: '10px' }}>📍 {pueblo.departamento}</p>
        <p style={{fontSize: '1rem', color: '#34495e', marginBottom: '20px', lineHeight: '1.6', textAlign: 'justify'}}>{pueblo.descripcion}</p>

        <div style={{ textAlign: 'left', backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '15px' }}>
          <h3 style={{color: '#27ae60', marginTop: '0'}}>Atractivo Principal</h3>
          <p style={{color: '#34495e', marginBottom: '20px'}}>{pueblo.atractivo}</p>
          <h3 style={{color: '#27ae60'}}>Clima</h3>
          <p style={{color: '#34495e', marginBottom: '0'}}>{pueblo.clima}</p>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<ListaPueblos />} />
      <Route path="/pueblo/:id" element={<DetallePueblo />} />
    </Routes>
  );
}

export default App;