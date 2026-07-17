import express from 'express';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to parse JSON bodies up to 10MB (to support base64 images if any)
  app.use(express.json({ limit: '10mb' }));

  const contentFilePath = path.join(process.cwd(), 'src', 'data', 'siteContent.json');

  // API Route: Get Site Content
  app.get('/api/get-content', (req, res) => {
    try {
      if (fs.existsSync(contentFilePath)) {
        const fileData = fs.readFileSync(contentFilePath, 'utf-8');
        const parsed = JSON.parse(fileData);
        return res.json(parsed);
      } else {
        return res.status(404).json({ error: 'Arquivo siteContent.json não encontrado.' });
      }
    } catch (err: any) {
      console.error('Erro ao ler siteContent.json:', err);
      return res.status(500).json({ error: err.message });
    }
  });

  // API Route: Save Site Content
  app.post('/api/save-content', (req, res) => {
    try {
      const content = req.body;
      if (!content || typeof content !== 'object') {
        return res.status(400).json({ error: 'Conteúdo inválido.' });
      }

      // Certificar que a pasta existe
      const dir = path.dirname(contentFilePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      // Adicionar timestamp de atualização para controle de cache/deploy
      content.updatedAt = Date.now();

      // Escrever as alterações no arquivo físico siteContent.json
      fs.writeFileSync(contentFilePath, JSON.stringify(content, null, 2), 'utf-8');
      console.log('✅ Alterações salvas com sucesso em src/data/siteContent.json!');
      return res.json({ success: true });
    } catch (err: any) {
      console.error('Erro ao salvar siteContent.json:', err);
      return res.status(500).json({ error: err.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
