# Try to cancel the subscription · Tente cancelar a assinatura

![Preview](preview.jpg)

**EN** · A "Cancel" button that runs away from your mouse, in pure HTML, CSS and JavaScript (no libraries).
Every try makes it harder... can you click it?

**PT** · Um botão "Cancelar" que foge do mouse, em HTML, CSS e JavaScript puros (sem biblioteca).
Cada tentativa deixa mais difícil... você consegue clicar?

---

## English

### How it works
- When the mouse gets within 110 px of **Cancel**, it jumps to a random spot far from the cursor.
- Every try makes it harder: the label changes, the button shrinks, the green button grows, and at try 9 three **fake buttons** appear.
- At try 14 the button gives up... but the green button jumps in front of it. 😈
- Every jump plays a higher note (Web Audio).

### Run it
Open `index.html` in any modern browser. It works on phones too (tap near the button).

### Tweak it
All in `script.js`:
| What | Where |
|---|---|
| How close the mouse can get | `> 110` in `near()` |
| How far it jumps | `Math.min(350, ...)` |
| Button labels | `labels` |
| When the fakes appear | `tries === 9` |
| When the trap starts | `tries === 14` |

---

## Português

### Como funciona
- Quando o mouse chega a 110 px do **Cancelar**, ele pula pra um lugar aleatório longe do cursor.
- Cada tentativa deixa mais difícil: o texto muda, o botão encolhe, o verde cresce e na tentativa 9 aparecem três **botões falsos**.
- Na tentativa 14 o botão desiste... mas o verde pula na frente dele. 😈
- Cada pulo toca uma nota mais aguda (Web Audio).

### Como rodar
Abra o `index.html` em qualquer navegador atual. Funciona no celular também (toque perto do botão).

A versão com os textos e comentários em português está na pasta [`pt-br/`](pt-br/).

### Como mexer
Tudo no `script.js`:
| O quê | Onde |
|---|---|
| Quão perto o mouse pode chegar | `> 110` no `near()` |
| Distância do pulo | `Math.min(350, ...)` |
| Textos do botão | `labels` |
| Quando surgem os falsos | `tries === 9` |
| Quando começa a armadilha | `tries === 14` |

---

## License · Licença
MIT. See [LICENSE](LICENSE).
