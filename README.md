# ⚡ MCP OS [DEMO] — Liquid Glass Web OS Dashboard

> **Interactive Portfolio Demonstration Edition (Frontend-Only)**  
> Plataforma de alta fidelidade e performance para organização centralizada de marcadores, telemetria e atalhos operacionais com design **Apple Liquid Glassmorphism**, 34 Shaders WebGL procedurais e persistência local instantânea via IndexedDB e LocalStorage.
> 
> 🌐 **Live Demo Oficial**: [https://mcpos-demo.vercel.app](https://mcpos-demo.vercel.app)  
> 🔗 **Espelho Alternativo**: [https://m-c-p-os-demo.vercel.app](https://m-c-p-os-demo.vercel.app)

---

## 🌟 Visão Geral

O **MCP OS** é um painel operacional web desenvolvido sob medida para máxima produtividade, foco e estética visual premium. Esta versão de **Demonstração (DEMO)** é 100% **Frontend-Only**, sem dependência de banco de dados remoto ou credenciais de terceiros, garantindo máxima segurança, privacidade e velocidade instantânea de carregamento.

### 💎 Principais Funcionalidades da Demonstração

1. **Abertura Suave & Revelação Animada (Demo Boot Experience)**:
   - Tela base imersiva com frosted glass badge e barra de inicialização ultra suave.
   - Transição coreografada em cascata para sidebar de widgets, dock de atalhos e cartões de aplicação.
2. **Interface Apple Liquid Glassmorphism**:
   - Efeitos multicamada de `backdrop-filter: blur`, realces especulares e sombras volumétricas a 60fps.
3. **Engine Visual com 34 Shaders WebGL**:
   - Shaders procedurais renderizados via engine leve OGL (Soft Aurora, 3D Particles, Ferrofluid, Liquid Chrome, Antigravity, Plasma Waves e muito mais).
4. **Dock Unificada com Super Atalhos & Menus Líquidos**:
   - Navegação por categorias (*Developer Tools*, *Cloud & Infrastructure*, *Discord Space*, *Privacy & Security*, *Social & Growth*).
   - Menus suspensos táteis e expansíveis para Google Ecosystem, YouTube e Central 3D.
5. **Painel Administrativo Studio**:
   - Gestão interativa de marcadores, sub-atalhos e galeria de wallpapers customizados com persistência local em IndexedDB e LocalStorage.
   - Modo Demonstração com autenticação local via Web Crypto API (SHA-256) e acesso demo imediato com 1 clique.
6. **Segurança e Higienização Máxima**:
   - Arquitetura puramente estática (Frontend-Only), sem cookies de rastreamento, sem segredos ou APIs externas.

---

## 🛠️ Stack Tecnológica

| Camada | Tecnologia |
| :--- | :--- |
| **Interface & Apresentação** | Vanilla HTML5, CSS3 Modern Glassmorphism, CSS Custom Properties |
| **Engine Gráfica** | WebGL 2.0 com biblioteca OGL (34 Shaders procedurais) |
| **Lógica de Aplicação** | JavaScript ES2024 Modern Vanilla (zero dependências pesadas) |
| **Persistência de Dados** | IndexedDB (`MCP_MediaDB`) para mídias pesadas & LocalStorage para configurações |
| **Criptografia & Auth** | Web Crypto API (`crypto.subtle` SHA-256) puramente no navegador |
| **PWA & Offline Cache** | Service Worker (`sw.js`) e CacheStorage API |

---

## 🚀 Como Executar Localmente

### Pré-requisitos
- Qualquer navegador moderno com suporte a WebGL e CSS Backdrop Filter.
- Python 3.8+ (opcional, para servir localmente):

```bash
# 1. Clone o repositório demo
git clone https://github.com/MateusCelestinoProX/m-c-p-os-demo.git

# 2. Acesse a pasta do projeto
cd m-c-p-os-demo

# 3. Inicie o servidor local estático
python3 server.py
```

Acesse em seu navegador: `http://localhost:5000/index.html`

---

## 📂 Estrutura do Projeto

```
m-c-p-os-demo/
├── css/
│   └── style.css                # Engine completo Liquid Glassmorphism
├── js/
│   ├── app.js                   # Orquestrador central e lógica de demo
│   ├── ogl.js                   # WebGL mini-engine
│   ├── webgl-backgrounds.js     # 34 Shaders procedurais
│   ├── media-cache-manager.js   # Gerenciador de armazenamento persistente
│   └── media-compressor.js      # Otimização local de mídias
├── images/                      # Galerias de papéis de parede categorizados
├── index.html                   # Estrutura principal do Web OS
├── server.py                    # Servidor local estático multithread
├── vercel.json                  # Headers de segurança e regras de deploy estático
└── README.md                    # Documentação do projeto
```

---

## 👤 Autor

**Mateus Celestino Pro X**  
GitHub: [@MateusCelestinoProX](https://github.com/MateusCelestinoProX)
