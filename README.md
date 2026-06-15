# Eclipse Arena

Um jogo 2D de ação e luta em mundo aberto com combate avançado, sistema de progressão, zumbis, rituais do Eclipse e muito mais.

## 🎮 Características

### Sistema de Combate Avançado
- **Ataque Leve (J)**: Soco rápido com dano moderado
- **Ataque Forte (K)**: Soco poderoso com dano alto
- **Bloqueio (L)**: Reduz dano recebido em 70%
- **Esquiva (I)**: Movimento rápido com invencibilidade temporária
- **Agarrão (O)**: Ataque curto alcance com dano elevado
- **Ultimate (U)**: Habilidade especial devastadora em área

### Sistema de Progressão
- Níveis e XP
- Pontos de habilidade
- Atributos (Força, Agilidade, Inteligência, Vitalidade, Sorte)
- Conquistas e missões diárias

### Mundo Aberto
- **Cidade em Ruínas**: Ambiente urbano pós-apocalíptico
- **Floresta Maldita**: Floresta densa com criaturas mutantes
- **Praia do Desespero**: Litoral com perigos marinhos

### Inimigos
- **Zumbi Comum**: Lento mas persistente
- **Corredor**: Extremamente rápido e agressivo
- **Gigante**: Enorme com força devastadora

### Rituais do Eclipse
- **Ritual do Sol**: Aumenta ataque e defesa
- **Ritual das Sombras**: Aumenta velocidade e invisibilidade

## 🚀 Como Jogar

### Controles
- **WASD / Setas**: Mover
- **Shift**: Correr
- **J**: Ataque Leve
- **K**: Ataque Forte
- **L**: Bloquear
- **I**: Esquivar
- **O**: Agarrar
- **U**: Ultimate
- **ESC**: Pausar

### Como Iniciar
1. Abra o arquivo `index.html` em um navegador moderno
2. O jogo carregará automaticamente
3. Use os controles listados acima para jogar

## 📁 Estrutura do Projeto

```
eclipse-arena/
├── index.html              # Página principal do jogo
├── game.js                 # Lógica principal do jogo
├── data/                   # Dados do jogo
│   ├── characters.js       # Sistema de personagens
│   ├── rituals.js          # Sistema de rituais
│   ├── zombies.js          # Sistema de zumbis
│   ├── biomes.js           # Sistema de biomas
│   └── config.js           # Configurações globais
└── systems/                # Sistemas do jogo
    ├── combat.js           # Sistema de combate
    ├── world.js            # Sistema de mundo
    ├── progression.js      # Sistema de progressão
    └── ui.js               # Sistema de interface
```

## 🎯 Personagens

### Kael - Guerreiro Solar
- **Stats**: Vida 120, Ataque 15, Defesa 12, Velocidade 8, Combo 10
- **Ultimate**: Explosão Solar - Dano em área de 80
- **Ritual Favorito**: Sol
- **Descrição**: Um mestre das artes marciais que canaliza o poder do sol

## 🔧 Tecnologias

- **Phaser.js 3.60.0**: Framework de jogos 2D
- **JavaScript ES6+**: Lógica do jogo
- **HTML5/CSS3**: Interface do usuário
- **LocalStorage**: Sistema de save/load

## 📋 Roadmap

### Implementado ✅
- Sistema de combate avançado
- Sistema de personagens
- Sistema de biomas
- Sistema de zumbis
- Sistema de progressão
- Sistema de UI
- Sistema de save/load

### Em Desenvolvimento 🚧
- Sistema de hordas e invasões
- NPCs com diálogos
- Sistema de veículos
- Chefes épicos
- Evento Eclipse raro
- Otimização 60 FPS

### Planejado 📝
- Multiplayer PvP
- Mais personagens (meta: 20)
- Mais rituais (meta: 12)
- Mais biomas
- Sistema de guildas
- Temporadas competitivas

## 🐛 Conhecidos

- O jogo requer um servidor HTTP para funcionar corretamente devido a políticas de CORS
- Recomendado usar VS Code Live Server ou similar para desenvolvimento

## 📝 Licença

Este projeto é desenvolvido para fins educacionais e de entretenimento.

## 🤝 Contribuindo

Este é um projeto em desenvolvimento. Sugestões e feedback são bem-vindos!

## 📧 Contato

Para questões ou sugestões, abra uma issue no repositório.

---

**Divirta-se jogando Eclipse Arena! 🎮⚔️**
