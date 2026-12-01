# Desafio 2 — Formulário com Validação (Programa Trilhas)

Página de inscrição do Programa Trilhas feita com **HTML**, **CSS** e **JavaScript** puro, a partir do design do Figma.

## Como abrir

Não precisa instalar nada: basta abrir o arquivo `index.html` no navegador.

## Estrutura

```
desafio-trilhas/
├── index.html      # estrutura da página e do formulário
├── css/style.css   # estilos, estados de erro/sucesso e responsividade
└── js/script.js    # validação, máscaras e upload
```

## Campos validados

| Campo | Regras | Exemplo de mensagem de erro |
|---|---|---|
| **Nome completo** | obrigatório; apenas letras; nome e sobrenome; mínimo de 5 letras | "Informe nome e sobrenome." |
| **E-mail** | obrigatório; formato `nome@dominio.com` | "Digite um e-mail válido, por exemplo: nome@exemplo.com." |
| **CPF** | obrigatório; 11 números; dígitos verificadores válidos | "CPF inválido. Confira os números digitados." |
| **Telefone** | obrigatório; DDD + 8 ou 9 números; celular começa com 9 | "Digite o telefone com DDD, por exemplo: (98) 91234-5678." |

### Como a validação funciona

- O erro aparece **logo abaixo do campo**, com o campo destacado em vermelho.
- O campo é validado quando a pessoa **sai dele** e, se já estiver com erro, **enquanto ela corrige** (o erro some assim que o valor fica certo).
- Ao clicar em **Realizar inscrição**, todos os campos são conferidos, aparece um resumo com a quantidade de erros e o cursor vai para o primeiro campo errado.
- **Cancelar** limpa o formulário e os erros.
- CPF, telefone e CEP recebem máscara automática enquanto a pessoa digita.

### Acessibilidade

- Cada campo tem `label`; as mensagens de erro estão ligadas ao campo por `aria-describedby` e são anunciadas por leitores de tela (`aria-live`).
- Campos com erro recebem `aria-invalid="true"`.
- Todos os elementos podem ser usados pelo teclado, com foco visível.

## Responsividade

O layout se adapta a desktop, tablet e celular (pontos de quebra em 860px, 720px e 480px).
