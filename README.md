# puc_mvp_qualidade_software_sistemas_inteligentes

Repositório com o código fonte do MVP da Disciplina de Qualidade de Software, Segurança e Sistemas Inteligentes da PUC-Rio

Link para o notebook do google collab: https://colab.research.google.com/drive/14i3S62TlEcghx8ai4dRZfUnfi2zckYVz?usp=sharing

Para facilitar a tarefa o modelo gerado no notebook collab foi importado como um arquivo python no repositório.

## Como instalar

### Backend
Para rodar o backend é necessário instalar as bibliotecas utilizadas no projeto, para isso basta usar:
`pip install -r requirements.txt`

### Frontend
Para rodar o frontend basta abrir o arquivo index.html. Porém recomendo instalar a extensão do VS Code *Live Server*. 

## Como executar
<ol>
    <li>Para executar a aplicação primeiro é preciso iniciar o aplicativo. Abra o diretório do backend e execute: 
    <code>flask run</code> 
        <ul>
            <li> Caso exista outra aplicação rodando na porta 5000, é necessário executar o comando <code>flask run --port $$$$</code>, onde $$$$ é a nova porta 
        </ul>
    <li>Para abrir o frontend abra o arquivo <code>index.html</code> no diretório do frontend, com qualquer navegador de sua escolha. Caso utilize o Live Server, basta clicar com o botão direito no arquivo index.html no VS Code e clicar em <em>Open with Live Server</em>
        <ul>
            <li> Caso a porta da aplicação tenha mudado, altere o <code>const API_URL = "http://127.0.0.1:5000/modelo"</code> no arquivo <strong>script.js</strong> para a porta definida no backend
        </ul>
</ol>

## Teste automatizados

Para executar os testes automatizados, basta entrar na pasta do backend e executar <code>pytest -v</code>
