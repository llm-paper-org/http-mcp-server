# Serveur Basique MCP HTTP 
Voici l'exemple d'un serveur MCP utilisant le transport HTTP.

Pour tester localement, il faut :

Installer les dépendances : npm install
Exécuter le client : node index.js


## Tester dans Postman

Vous pouvez tester ce serveur en utilisant Postman ou un outil similaire.
1. Cliquez sur "New" et sélectionnez "MCP".

![alt text](images/mcp-screen-1.png)

Dans la fenêtre qui s'ouvre, sélectionnez "HTTP" comme type de requête.

![alt text](images/mcp-screen-2.png)

2. Entrez l'URL de votre serveur (par exemple, http://localhost:3004/mcp) et cliquez sur "Connecter".

Après la connexion, vous pouvez voir la liste des "Tools", "Prompts" et "Resources" disponibles sur votre serveur MCP. Sélectionnez-en un pour interagir avec lui.

![alt text](images/mcp-screen-3.png)

## Tester dans VSCode

Vous pouvez également tester ce serveur en utilisant l'extension MCP dans VSCode.
Exécutez la commande suivante pour l'ajouter :   
```bash
code --add-mcp "{\"name\":\"my-server\",\"type\":\"http\",\"url\":\"http://localhost:3004/mcp\"}"
```





