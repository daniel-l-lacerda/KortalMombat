import express from 'express';
import pacote from '../package.json' with { type: 'json' };
import lutadoresRouter, {lutadores} from './routes/lutadores.js';

const app = express();
const PORTA = 3000;
app.use(express.json());

// Home Page
app.get('/', (req, res) => {
  res.send(`Nossa Home Page: ${pacote.name} ${pacote.version}`);
});

app.use('/lutadores', lutadoresRouter);




// Rota de post
app.post('/previsoes', async (req, res) => {
  const [id1, id2] = req.body.lutadores;
  const lutadores = await listarLutadores();
  const lutador1 = lutadores.find((item) => {
    return item.id === id1;
  });
  const lutador2 = lutadores.find((item) => {
    return item.id === id2;
  });

  const favorito =
    lutador1.nivel_poder >= lutador2.nivel_poder ? lutador1 : lutador2;
  res.json({
    favorito: favorito.nome,
    diferenca: lutador1.nivel_poder - lutador2.nivel_poder,
  });
});

app.listen(
  PORTA,
  console.log(
    `API ${pacote.name}, versão ${pacote.version} rodando em - http://localhost:${PORTA}`,
  ),
);
