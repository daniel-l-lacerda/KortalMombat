import { Router } from 'express';
import dadosIniciais from '../../data/lutadores.json' with { type: 'json' };

const router = Router();

// Armazenamento temporario
export const lutadores = [...dadosIniciais];
let proximoId = Math.max(...lutadores.map((lutador) => lutador.id)) +1;


function buscarIndice(id) {
  return lutadores.findIndex((lutador) => lutador.id === Number(id));
}

const OBRIGRATORIOS = ['nome', 'reino', 'nivel_poder'];

function camposAusentes(dados){
  return OBRIGRATORIOS.filter((campo) => dados?.[campo] === undefined);
}

// Rota lutadores
router.get('/', (req, res) => {
  try {
    const { poderMin } = req.query;

    if (poderMin === undefined) {
      return res.json(lutadores);
    }

    const minimo = Number(poderMin);
    res.json(
      lutadores.filter((lutador) => {
        return lutador.nivel_poder >= minimo;
      }),
    );
  } catch (erro) {
    console.error(`Falha ${erro.message}`);
    res.status(500).json({ erro: 'Erro de Oém Undo' });
  }
});

// Rota de campeão
router.get('/campeao', (req, res) => {
  const campeao = lutadores.reduce((atual, lutador) => {
    return lutador.nivel_poder > atual.nivel_poder ? lutador : atual;
  });
  res.json(campeao);
});

// lutadores/id
router.get('/:id', (req, res) => {
  const indice = buscarIndice(req.params.id);

  if (indice === -1) {
    return res.status(404).json({ erro: 'Lutador não encontrado' });
  }

  res.json(lutadores[indice]);
});

//Criar lutadores 
router.post('/', (req,res) => {
  const ausentes =camposAusentes(req.body);

  if (ausentes.length > 0){
    return res.status(400).json({erro: 'Campos obrigatórios ausentes', ausentes});
  }

  
  const {nome, reino, nivel_poder} = req.body;
  const novo = {id: proximoId++, nome, reino, nivel_poder};
  lutadores.push(novo)
  res.status(201).json(novo);
});

// Atualizar Lutador

router.put('/:id', (req, res) => {
  const indice = buscarIndice(req.params.id);

  if (indice === -1) {
    return res.status(404).json({ erro: 'Lutador não encontrado' });
  }

  const { nome, reino, nivel_poder } = req.body;
  lutadores[indice] = {id: lutadores[indice].id, nome, reino, nivel_poder };
  res.json(lutadores[indice]);
})

// Excluir lutador
router.delete('/:id', (req, res) => {
  const indice = buscarIndice(req.params.id);

  if (indice === -1) {
    return res.status(404).json({ erro: 'Lutador não encontrado' });
  }

  lutadores.splice(indice, 1);
  res.status(204).end();
})

export default router;
