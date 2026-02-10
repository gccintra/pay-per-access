import { Elysia } from 'elysia';
import { cors } from '@elysiajs/cors';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);

const app = new Elysia()
  .onRequest(({ request }) => {
    const timestamp = new Date().toISOString();
    const url = new URL(request.url);
    console.log(`\n[${timestamp}] 📥 ${request.method} ${url.pathname}`);
  })
  
  .onAfterHandle(({ request }) => {
    const timestamp = new Date().toISOString();
    const url = new URL(request.url);
    console.log(`[${timestamp}] ✅ ${request.method} ${url.pathname} - Sucesso`);
  })
  
  .onError(({ error, code, request }) => {
    const timestamp = new Date().toISOString();
    const url = new URL(request.url);
    console.log(`\n[${timestamp}] 🔥 ERRO em ${request.method} ${url.pathname}`);
    console.log(`Código: ${code}`);
    
    // Type guard para verificar se é um Error
    const errorMessage = error instanceof Error ? error.message : String(error);
    const errorStack = error instanceof Error ? error.stack : undefined;
    
    console.log(`Mensagem: ${errorMessage}`);
    if (errorStack) {
      console.log(`Stack: ${errorStack}`);
    }
    
    return {
      error: code,
      message: errorMessage,
      path: url.pathname
    };
  })
  
  .use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
  }))
  
  .get('/', () => {
    console.log('💬 Resposta: API funcionando!');
    return { message: 'API funcionando!' };
  })
  
  .get('/health', () => {
    console.log('💬 Health check OK');
    return { status: 'ok' };
  })
  
  .get('/users', async () => {
    console.log('📊 Buscando usuários no Supabase...');
    console.log(`🔗 URL: ${process.env.SUPABASE_URL}`);
    console.log(`🔑 Key: ${process.env.SUPABASE_ANON_KEY?.substring(0, 20)}...`);
    
    const { data, error } = await supabase.from('users').select('*');
    
    if (error) {
      console.error('❌ Erro do Supabase:', error);
      throw error;
    }
    
    console.log(`✅ ${data?.length || 0} usuário(s) encontrado(s)`);
    return data;
  })
  
  .post('/users', async ({ body }: { body: any }) => {
    console.log('📝 Criando novo usuário...');
    console.log('📦 Dados recebidos:', JSON.stringify(body, null, 2));
    
    const { data, error } = await supabase
      .from('users')
      .insert(body)
      .select();
    
    if (error) {
      console.error('❌ Erro ao criar usuário:', error);
      throw error;
    }
    
    console.log('✅ Usuário criado com sucesso:', data);
    return data;
  })
  
  .listen(3000);

console.log('\n🚀 ===============================================');
console.log('🦊 Servidor Elysia rodando!');
console.log(`📍 URL: http://localhost:${app.server?.port}`);
console.log(`🔗 Supabase URL: ${process.env.SUPABASE_URL}`);
console.log(`🔑 Supabase Key: ${process.env.SUPABASE_ANON_KEY?.substring(0, 30)}...`);
console.log(`🌐 Frontend URL: ${process.env.FRONTEND_URL}`);
console.log('🚀 ===============================================\n');
