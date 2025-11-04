/*
    ========================================
    JOGO MARIO JUMP - LÓGICA JAVASCRIPT
    ========================================
    
    Arquivo de lógica e interatividade do jogo
    
    Conceitos JavaScript abordados:
    - DOM Manipulation (querySelector, classList)
    - Event Listeners (addEventListener)
    - Timers (setTimeout, setInterval, clearInterval)
    - Computed Styles (getComputedStyle)
    - Collision Detection (detecção de colisão)
    - String Manipulation (replace)
    - Conditional Logic (if)
    
    Estrutura do código:
    1. Seleção de elementos DOM
    2. Função de pulo
    3. Loop de verificação de colisão
    4. Event listener para controle do jogador
    
    Prof. Alexsander Barreto - AlexHolanda.com.br
    ========================================
*/

/* 
    ==========================================
    SELEÇÃO DE ELEMENTOS DOM
    ==========================================
    Captura referências dos elementos HTML para manipulação
*/

const mario = document.querySelector(".mario");
/* 
    querySelector('.mario'):
    - Busca o PRIMEIRO elemento com a classe "mario"
    - Retorna referência ao elemento <img class="mario">
    - Permite manipulação: adicionar/remover classes, mudar estilos, etc.
    - Equivalente jQuery: $('.mario').first()
*/

const pipe = document.querySelector(".pipe");
/* 
    querySelector('.pipe'):
    - Captura referência do elemento cano
    - Usado para obter posição (offsetLeft) e parar animação
    - IMPORTANTE: seletor de classe (.) vs seletor de ID (#)
*/

/* 
    ==========================================
    FUNÇÃO JUMP: CONTROLA O PULO DO MARIO
    ==========================================
    Função executada quando jogador pressiona qualquer tecla
*/
const jump = () => {
  /* 
        Arrow Function (ES6+):
        Sintaxe moderna e concisa de declarar funções
        const jump = () => {} equivale a function jump() {}
        Vantagens: sintaxe limpa, não cria próprio contexto 'this'
    */

  mario.classList.add("jump");
  /* 
        classList.add('jump'):
        - Adiciona a classe CSS "jump" ao elemento Mario
        - Dispara animação CSS definida em style.css
        - .jump { animation: jump 500ms ease-out; }
        - Elemento pode ter múltiplas classes: "mario jump"
        
        IMPORTANTE: Manipulação de classes é preferível a estilos inline
        Mantém separação de responsabilidades (CSS para estilos)
    */

  setTimeout(() => {
    /* 
            setTimeout():
            - Executa função após determinado tempo (em milissegundos)
            - Sintaxe: setTimeout(função, delay)
            - 500ms: mesmo tempo da animação CSS do pulo
            
            Arrow function como callback:
            - () => {} é a função executada após o delay
            - Alternativa: setTimeout(function() {...}, 500)
        */

    mario.classList.remove("jump");
    /* 
            classList.remove('jump'):
            - Remove a classe "jump" após 500ms
            - Finaliza a animação CSS
            - Permite que Mario pule novamente (classe pode ser re-adicionada)
            
            LÓGICA: 
            1. Tecla pressionada → add('jump') → animação inicia
            2. Após 500ms → remove('jump') → pronto para novo pulo
            
            SEM ISSO: Mario não poderia pular múltiplas vezes
        */
  }, 500);
  /* 
        Delay de 500ms:
        - Sincronizado com duração da animação CSS (500ms)
        - Garante que animação complete antes de remover classe
        - Se fosse menor: animação cortada
        - Se fosse maior: delay desnecessário entre pulos
    */
};

/* 
    ==========================================
    LOOP DE DETECÇÃO DE COLISÃO
    ==========================================
    setInterval: Executa função repetidamente em intervalos regulares
*/
const loop = setInterval(() => {
  /* 
        setInterval(função, intervalo):
        - Executa função a cada X milissegundos
        - Retorna ID do intervalo (armazenado em 'loop')
        - ID usado posteriormente para parar: clearInterval(loop)
        - 10ms: verificação muito rápida (100 vezes por segundo)
        
        IMPORTANTE: Guardar referência em variável permite parar depois
        const loop = setInterval(...) permite clearInterval(loop)
    */

  console.log("loop");
  /* 
        console.log():
        - Imprime mensagem no console do navegador (F12)
        - Útil para debug e acompanhar execução
        - Mostra que loop está executando continuamente
        - ATENÇÃO: Em produção, remover logs para performance
    */

  const pipePosition = pipe.offsetLeft;
  /* 
        offsetLeft:
        - Propriedade DOM que retorna posição do elemento (em pixels)
        - Distância da borda esquerda do elemento até seu container posicionado
        - Atualiza automaticamente conforme animação CSS move o cano
        - Tipo: número inteiro (ex: 450, 320, 150...)
        
        IMPORTANTE: Captura posição ATUAL do cano em movimento
        Essencial para detecção de colisão dinâmica
    */

  const marioPosition = +window
    .getComputedStyle(mario)
    .bottom.replace("px", "");
  /* 
        LINHA COMPLEXA - Vamos decompor:
        
        1. window.getComputedStyle(mario):
           - Retorna TODOS os estilos calculados do elemento
           - Inclui estilos CSS, inline e computados pelo navegador
           - Retorna objeto CSSStyleDeclaration
        
        2. .bottom:
           - Acessa propriedade 'bottom' do estilo
           - Retorna STRING: "0px", "180px", etc.
           - Não é número, é texto!
        
        3. .replace('px', ''):
           - Remove o sufixo "px" da string
           - "180px" → "180"
           - Ainda é string, não número!
        
        4. + (operador unário):
           - Converte string para número
           - +"180" → 180
           - Permite operações matemáticas
        
        RESULTADO: posição vertical do Mario em pixels (número)
        - 0: no chão
        - 180: no ar (altura máxima do pulo)
        
        ALTERNATIVA MAIS LEGÍVEL:
        parseInt(window.getComputedStyle(mario).bottom)
    */

  /* 
        ==========================================
        DETECÇÃO DE COLISÃO E GAME OVER
        ==========================================
        Verifica se Mario colidiu com o cano
    */
  if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80) {
    /* 
            CONDIÇÃO COMPOSTA - Três verificações simultâneas (AND lógico):
            
            1. pipePosition <= 120:
               - Cano está próximo do Mario (até 120px da esquerda)
               - Zona de perigo: onde colisão pode ocorrer
               - Mario fica entre 0-150px (sua largura)
            
            2. pipePosition > 0:
               - Cano ainda está visível na tela
               - Evita falso positivo quando cano sai pela esquerda
               - Valores negativos = cano já passou
            
            3. marioPosition < 80:
               - Mario está BAIXO (não pulou ou já desceu)
               - Altura do cano: aproximadamente 80px
               - Se Mario está abaixo de 80px = não passou sobre o cano
            
            COLISÃO DETECTADA QUANDO:
            - Cano na posição do Mario (pipePosition <= 120)
            - Cano visível na tela (pipePosition > 0)
            - Mario não pulou alto suficiente (marioPosition < 80)
            
            LÓGICA DO JOGO:
            - Pulo leva Mario a 180px (bem acima de 80px)
            - Se não pular, fica em 0px (abaixo de 80px) = COLISÃO
        */

    /* 
            ==========================================
            SEQUÊNCIA DE GAME OVER
            ==========================================
            Código executado quando colisão é detectada
        */

    pipe.style.animation = "none";
    /* 
            Para a animação CSS do cano:
            - Remove propriedade animation
            - Cano congela na posição atual
            - Necessário para "congelar" estado do jogo
            
            IMPORTANTE: Manipulação inline de estilo
            Sobrescreve estilo CSS (especificidade maior)
        */

    pipe.style.left = `${pipePosition}px`;
    /* 
            Fixa posição do cano:
            - Template literal (ES6): `${variável}` interpola valor
            - pipePosition é número, adiciona "px" para CSS válido
            - Define posição estática onde animação parou
            
            POR QUE NECESSÁRIO:
            - animation: 'none' remove animação
            - Sem posição definida, elemento voltaria ao estado inicial
            - Fixa visualmente onde colisão ocorreu
        */

    mario.style.animation = "none";
    /* 
            Para qualquer animação do Mario:
            - Congela Mario (caso esteja pulando)
            - Mantém posição exata da colisão
        */

    mario.style.bottom = `${marioPosition}px`;
    /* 
            Fixa altura do Mario:
            - Preserva posição vertical exata da colisão
            - Template literal: converte número para string CSS
            - Evita que Mario "caia" após congelar animação
        */

    mario.src = "./mario-jump-images/game-over.png";
    /* 
            Troca imagem do Mario:
            - mario.gif (correndo) → game-over.png (derrotado)
            - Propriedade .src altera atributo src do <img>
            - Feedback visual imediato ao jogador
            - Caminho relativo à raiz do projeto
        */

    mario.style.width = "75px";
    /* 
            Reduz largura do Mario:
            - 150px (correndo) → 75px (caído)
            - Imagem game-over.png é menor
            - Ajusta proporção visual
        */

    mario.style.marginLeft = "50px";
    /* 
            Ajusta posição horizontal:
            - Adiciona margem esquerda de 50px
            - Compensa redução de tamanho
            - Mantém Mario visualmente alinhado ao ponto de colisão
        */

    clearInterval(loop);
    /* 
            Para o loop de detecção:
            - clearInterval() cancela setInterval
            - Usa ID armazenado em 'loop'
            - Para verificações de colisão (jogo encerrado)
            - Economiza recursos (não verifica mais)
            
            CRÍTICO: Sem isso, loop continuaria executando
            Mensagens console.log() continuariam
            Verificações desnecessárias consumiriam processamento
        */
  }
}, 10);
/* 
    Intervalo de 10 milissegundos:
    - Verifica colisão 100 vezes por segundo (1000ms / 10ms)
    - Detecção muito precisa e responsiva
    - Menor intervalo = mais preciso, mas mais processamento
    - Maior intervalo = menos preciso, pode "perder" colisões
    
    10ms É IDEAL:
    - Precisão suficiente para jogo fluido
    - Performance aceitável (não sobrecarrega navegador)
    - Taxa de atualização > 60 FPS típico
*/

/* 
    ==========================================
    EVENT LISTENER: CONTROLE DO JOGADOR
    ==========================================
    Detecta quando jogador pressiona tecla
*/
document.addEventListener("keydown", jump);
/* 
    addEventListener('keydown', função):
    - Registra "ouvinte" de evento no documento
    - 'keydown': evento disparado quando QUALQUER tecla é pressionada
    - jump: função executada quando evento ocorre
    
    IMPORTANTE NOTAR:
    - Sem parênteses: jump (não jump())
    - Passa referência da função, não executa imediatamente
    - jump() executaria na hora, queremos executar só ao pressionar tecla
    
    QUALQUER TECLA faz Mario pular:
    - Espaço, Enter, setas, letras, números...
    - Facilita jogabilidade (não requer tecla específica)
    
    ALTERNATIVAS MAIS ESPECÍFICAS:
    - Detectar tecla específica: event.key === 'Space'
    - Múltiplos eventos: 'keydown', 'click', 'touchstart'
    
    EXEMPLO REFINADO:
    document.addEventListener('keydown', (event) => {
        if (event.key === ' ' || event.key === 'ArrowUp') {
            jump();
        }
    });
*/

/*
    ========================================
    RESUMO DO FLUXO DE EXECUÇÃO
    ========================================
    
    1. CARREGAMENTO:
       - HTML carrega → script.js executa (defer)
       - Seleciona elementos DOM (mario, pipe)
       - Inicia loop de verificação (setInterval)
       - Registra listener de teclado (addEventListener)
    
    2. DURANTE O JOGO:
       - Loop verifica posições a cada 10ms
       - Jogador pressiona tecla → jump() executa
       - jump() adiciona classe → CSS anima
       - Após 500ms → classe removida → pronto para novo pulo
    
    3. DETECÇÃO DE COLISÃO:
       - A cada 10ms: verifica if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 80)
       - Se TRUE: colisão detectada!
    
    4. GAME OVER:
       - Para animações (pipe e mario)
       - Fixa posições atuais
       - Troca imagem do Mario
       - Para loop de verificação
       - Jogo congela (sem reinício automático)
    
    ========================================
    CONCEITOS DE PROGRAMAÇÃO APLICADOS
    ========================================
    
    1. EVENT-DRIVEN PROGRAMMING:
       - Programa responde a eventos (tecla pressionada)
       - addEventListener registra callbacks
    
    2. GAME LOOP:
       - setInterval cria loop contínuo
       - Verifica estado do jogo repetidamente
       - Padrão fundamental em desenvolvimento de jogos
    
    3. COLLISION DETECTION:
       - Verifica sobreposição de elementos
       - Usa posições e dimensões (bounding boxes)
       - Lógica booleana composta (AND)
    
    4. STATE MANAGEMENT:
       - Classes CSS representam estados (jump/normal)
       - Imagens diferentes para estados (running/game-over)
       - Animações ativas/pausadas
    
    5. TIMERS E ASSINCRONICIDADE:
       - setTimeout: ação futura única
       - setInterval: ação repetida
       - clearInterval: cancelamento de timer
    
    ========================================
    POSSÍVEIS MELHORIAS (EXERCÍCIOS)
    ========================================
    
    1. Sistema de pontuação:
       - Contador de canos ultrapassados
       - Exibir score em tempo real
    
    2. Dificuldade progressiva:
       - Aumentar velocidade do cano gradualmente
       - Reduzir intervalo entre canos
    
    3. Sons:
       - Som de pulo
       - Música de fundo
       - Som de game over
    
    4. Reinício do jogo:
       - Botão "Jogar novamente"
       - Resetar posições e animações
    
    5. Tecla específica para pulo:
       - Apenas espaço ou seta para cima
       - Evitar pulos acidentais
    
    6. Múltiplos obstáculos:
       - Vários canos com intervalos variados
       - Obstáculos voadores
    
    7. Detecção de colisão mais precisa:
       - Usar hitboxes (áreas de colisão menores)
       - Física mais realista
    
    8. Responsividade:
       - Adaptar para mobile (touch events)
       - Media queries para diferentes telas
    
    ========================================
    Prof. Alexsander Barreto - AlexHolanda.com.br
    ========================================
*/
