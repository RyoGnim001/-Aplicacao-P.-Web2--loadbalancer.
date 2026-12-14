# Aplicação P. Web2 — Load Balancer

Projeto da disciplina de Programação Web 2: publicação da aplicação React compilada em cinco nós Nginx, atrás de um load balancer Nginx com algoritmo Round Robin.

## Arquivos

- `dist/`: aplicação React compilada pelo Vite.
- `nginx.conf`: configuração principal do serviço Nginx do balanceador.
- `default.conf`: upstream com os cinco nós e encaminhamento das requisições.
- `dockerfile`: build alternativo para publicação em um único Nginx; não é necessário para executar o cenário com cinco nós.

## Requisitos

- Docker instalado e em execução.
- Node.js e npm para recompilar a aplicação quando houver alterações.

## Compilar a aplicação

Na raiz do projeto:

```bash
npm ci
npm run build
```

O Vite grava a aplicação pronta em `dist/`. O conteúdo dessa pasta é montado como volume nos cinco nós.

## Executar cinco nós e o balanceador

Execute na raiz do repositório. Os comandos criam uma rede Docker dedicada, iniciam os cinco servidores de conteúdo e, por último, o balanceador publicado na porta 8080 do host.

```bash
docker network create granja-net

for i in 1 2 3 4 5; do
  docker run -d --name node$i --network granja-net \
    -v "$PWD/dist:/usr/share/nginx/html:ro" \
    nginx:alpine
done

docker run -d --name granja-lb --network granja-net -p 8080:80 \
  -v "$PWD/nginx.conf:/etc/nginx/nginx.conf:ro" \
  -v "$PWD/default.conf:/etc/nginx/conf.d/default.conf:ro" \
  nginx:alpine
```

Acesse <http://localhost:8080>. O Nginx distribui as conexões entre `node1` a `node5` em Round Robin. Os dois arquivos de configuração são montados diretamente do host, conforme solicitado.

## Identificação do IP de origem

O balanceador envia `X-Real-IP` com o IP do cliente e acrescenta esse IP a `X-Forwarded-For` em cada requisição encaminhada. Os nós recebem esses cabeçalhos. O log de acesso do balanceador também registra o IP de origem e o nó atendente (`upstream=`):

```bash
docker logs -f granja-lb
```

Em ambiente com outro proxy na frente do Docker, configure o Nginx para confiar nos IPs desse proxy antes de usar o IP encaminhado como identidade do cliente.

## Verificar e encerrar

```bash
docker ps
docker logs granja-lb
docker stop granja-lb node1 node2 node3 node4 node5
docker rm granja-lb node1 node2 node3 node4 node5
docker network rm granja-net
```

Para testar cada nó diretamente, publique temporariamente uma porta diferente por nó, ou consulte `docker logs granja-lb` para ver a alternância no campo `upstream`.

## Publicação no GitHub

O nome solicitado pode ser usado como título do projeto. Como o GitHub não aceita espaços no nome técnico do repositório, use `Aplicacao-P-Web2-loadbalancer` (ou `Aplicacao-P-Web2-loadbalancer`, preservando a grafia sem acentos) ao criá-lo. Depois de criar o repositório, publique a branch atual:

```bash
git remote add entrega https://github.com/SEU-USUARIO/Aplicacao-P-Web2-loadbalancer.git
git push -u entrega master
```

Compartilhe o endereço do repositório como resposta do exercício.
