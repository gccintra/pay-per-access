import { useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  created_at?: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${import.meta.env.VITE_API_URL}/users`);
      
      if (!response.ok) {
        throw new Error('Erro ao buscar usuários');
      }
      
      const data = await response.json();
      setUsers(data || []);
    } catch (error) {
      console.error('Erro ao buscar usuários:', error);
      setError('Não foi possível carregar os usuários. Verifique se o backend está rodando.');
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email) {
      alert('Por favor, preencha todos os campos');
      return;
    }

    try {
      setSubmitting(true);
      const response = await fetch(`${import.meta.env.VITE_API_URL}/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Erro ao criar usuário');
      }

      setFormData({ name: '', email: '' });
      fetchUsers();
    } catch (error) {
      console.error('Erro ao criar usuário:', error);
      alert('Erro ao criar usuário. Tente novamente.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100vw',
      background: '#000',
      color: '#fff',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      overflow: 'auto'
    }}>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        input:focus, button:focus {
          outline: 2px solid #fff;
          outline-offset: 2px;
        }
      `}</style>

      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '2rem',
        width: '100%'
      }}>
        {/* Header */}
        <header style={{
          marginBottom: '3rem',
          paddingBottom: '2rem',
          borderBottom: '1px solid #333'
        }}>
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: '700',
            marginBottom: '0.5rem',
            color: '#fff',
            letterSpacing: '-0.02em'
          }}>
            Pay Per Access
          </h1>
          <p style={{ 
            color: '#888',
            fontSize: 'clamp(0.875rem, 2vw, 1rem)'
          }}>
            Sistema de gerenciamento de usuários
          </p>
        </header>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
          gap: '2rem',
          alignItems: 'start',
          width: '100%'
        }}>
          {/* Formulário */}
          <div style={{
            background: '#111',
            border: '1px solid #333',
            borderRadius: '8px',
            padding: '2rem',
            width: '100%'
          }}>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              marginBottom: '1.5rem',
              color: '#fff'
            }}>
              Novo Usuário
            </h2>
            
            <form onSubmit={handleSubmit} style={{ width: '100%' }}>
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  fontSize: '0.875rem',
                  color: '#aaa',
                  fontWeight: '500'
                }}>
                  Nome
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="João Silva"
                  style={{
                    width: '100%',
                    padding: '0.875rem',
                    background: '#000',
                    border: '1px solid #333',
                    borderRadius: '6px',
                    fontSize: '1rem',
                    color: '#fff',
                    transition: 'border-color 0.2s'
                  }}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#fff'}
                  onBlur={(e) => e.currentTarget.style.borderColor = '#333'}
                />
              </div>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  fontSize: '0.875rem',
                  color: '#aaa',
                  fontWeight: '500'
                }}>
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="joao@exemplo.com"
                  style={{
                    width: '100%',
                    padding: '0.875rem',
                    background: '#000',
                    border: '1px solid #333',
                    borderRadius: '6px',
                    fontSize: '1rem',
                    color: '#fff',
                    transition: 'border-color 0.2s'
                  }}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#fff'}
                  onBlur={(e) => e.currentTarget.style.borderColor = '#333'}
                />
              </div>
              
              <button
                type="submit"
                disabled={submitting}
                style={{
                  width: '100%',
                  padding: '1rem',
                  background: submitting ? '#333' : '#fff',
                  color: submitting ? '#666' : '#000',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: submitting ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseOver={(e) => {
                  if (!submitting) {
                    e.currentTarget.style.background = '#eee';
                  }
                }}
                onMouseOut={(e) => {
                  if (!submitting) {
                    e.currentTarget.style.background = '#fff';
                  }
                }}
              >
                {submitting ? 'Salvando...' : 'Adicionar Usuário'}
              </button>
            </form>
          </div>

          {/* Lista de Usuários */}
          <div style={{
            background: '#111',
            border: '1px solid #333',
            borderRadius: '8px',
            padding: '2rem',
            minHeight: '500px',
            width: '100%'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.5rem',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                color: '#fff'
              }}>
                Usuários
              </h2>
              <span style={{
                background: '#222',
                padding: '0.375rem 0.875rem',
                borderRadius: '20px',
                fontSize: '0.875rem',
                color: '#aaa',
                border: '1px solid #333'
              }}>
                {users.length}
              </span>
            </div>

            {loading ? (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '4rem 1rem',
                color: '#666'
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  border: '3px solid #222',
                  borderTop: '3px solid #fff',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                  marginBottom: '1rem'
                }} />
                <p style={{ fontSize: '0.875rem' }}>Carregando...</p>
              </div>
            ) : error ? (
              <div style={{
                background: '#1a0000',
                border: '1px solid #500',
                padding: '1rem',
                borderRadius: '6px',
                color: '#f88'
              }}>
                <strong>Erro:</strong> {error}
              </div>
            ) : users.length === 0 ? (
              <div style={{
                textAlign: 'center',
                padding: '4rem 1rem',
                color: '#666'
              }}>
                <div style={{ 
                  fontSize: '4rem', 
                  marginBottom: '1rem',
                  opacity: 0.3,
                  fontWeight: '100'
                }}>
                  ∅
                </div>
                <p style={{ 
                  fontSize: '1.125rem',
                  marginBottom: '0.5rem',
                  color: '#999'
                }}>
                  Nenhum usuário cadastrado
                </p>
                <p style={{ 
                  fontSize: '0.875rem',
                  color: '#555'
                }}>
                  Use o formulário ao lado para adicionar
                </p>
              </div>
            ) : (
              <div style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '0.875rem',
                width: '100%'
              }}>
                {users.map((user) => (
                  <div
                    key={user.id}
                    style={{
                      background: '#000',
                      border: '1px solid #333',
                      padding: '1.25rem',
                      borderRadius: '6px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      transition: 'all 0.2s',
                      width: '100%'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.borderColor = '#fff';
                      e.currentTarget.style.background = '#111';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.borderColor = '#333';
                      e.currentTarget.style.background = '#000';
                    }}
                  >
                    <div style={{
                      width: '52px',
                      height: '52px',
                      background: '#fff',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#000',
                      fontSize: '1.5rem',
                      fontWeight: '600',
                      flexShrink: 0
                    }}>
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div style={{ 
                      flex: 1,
                      minWidth: 0,
                      overflow: 'hidden'
                    }}>
                      <div style={{
                        fontWeight: '600',
                        fontSize: '1.125rem',
                        color: '#fff',
                        marginBottom: '0.25rem',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}>
                        {user.name}
                      </div>
                      <div style={{ 
                        color: '#888', 
                        fontSize: '0.875rem',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}>
                        {user.email}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer style={{
          marginTop: '4rem',
          paddingTop: '2rem',
          borderTop: '1px solid #333',
          textAlign: 'center',
          color: '#555',
          fontSize: '0.875rem'
        }}>
          <p>Elysia · Bun · Supabase · React</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
