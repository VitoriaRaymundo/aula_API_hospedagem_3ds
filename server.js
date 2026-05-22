import express from "express";//importa o express
import dotenv from "dotenv";
import cors from "cors";
const app = express();//faz o express funcionar no codigo
app.use(cors());
dotenv.config();

//array com conteúdo pra usar o GET 
const bd = [//mercado
    {
        id: 1,
        produto: "pepsi",
        categoria: "bebida",
        peso: "300g",
        prcompra: "15,90",
        prvenda: "15",

    },
    {
        id: 2,
        produto: "coca cola",
        categoria: "bebida",
        peso: "350ml",
        prcompra: "3",
        prvenda: "16",
    },
    {
        id: 3,
        produto: "desodorante",
        categoria: "higiene",
        peso: "200ml",
        prcompra: "4",
        prvenda: "12",
    },
    {
        id: 8,
        produto: "sabonete",
        categoria: "higiene",
        peso: "200ml",
        prcompra: "4",
        prvenda: "19",
    },
    {
        id: 4,
        produto: "blusa",
        categoria: "vestimenta",
        peso: "",
        prcompra: "15",
        prvenda: "49,90",
    },
    {
        id: 5,
        produto: "calça",
        categoria: "vestimenta",
        peso: "",
        prcompra: "30",
        prvenda: "99,90",
    },
    {
        id: 6,
        produto: "milkshake",
        categoria: "congelado",
        peso: "5g",
        prcompra: "0,1",
        prvenda: "30",
    },
    {
        id: 7,
        produto: "sorvete",
        categoria: "congelado",
        peso: "1kg",
        prcompra: "15",
        prvenda: "30",
    },
    {
        id: 9,
        produto: "pacoca",
        categoria: "doce",
        peso: "1kg",
        prcompra: "15",
        prvenda: "46",
    },
    {
        id: 10,
        produto: "pé de moleque",
        categoria: "congelado",
        peso: "1kg",
        prcompra: "15",
        prvenda: "46",
    },
];//fim do array/bd interna

//rota da api da url do navegador: rota padrão
app.get("/", (request, response) => {
    response.send("<h1>Procure pelo item esperado!</h1>");
});

app.get("/bd/produto/:produto", (request, response) => {
    const produto = request.params.produto;
    const resultado = bd.filter(p => p.produto.toLowerCase().includes(produto))
    response.status(200).json(resultado)

});
app.get("/bd/categoria/:categoria", (request, response) => {
    const categoria = request.params.categoria;
    const resultado = bd.filter(p => p.categoria.toLowerCase().includes(categoria))
    response.status(200).json(resultado)

});
app.get("/bd/preco/:prvenda", (request, response) => {
    const prvenda = request.params.prvenda;
    const resultado = bd.filter(p => p.prvenda.toLowerCase().includes(prvenda))
    response.status(200).json(resultado)

});

app.get("/bd", (request, response) => {//cria a rota url mostra o array dos jogos 
    response.status(200).json(bd)// resposta da solicitação de mostrar os jogos
});

app.get("/bd/:id", (request, response) => {//retorna jogo especifico pelo id
    const id = parseInt(request.params.id);
    const item = bd.find(i => i.id == id);//procura o id que seja de acordo com o id proposto pelo usuario


    if (!item) {
        return response.status(404).json({
            mensagem: "Id não encontrado!"
        })
    }
    response.status(200).json(item)
}); //filtro get que vai ser pedido na prova, + desenvolvido e pelo menos 3, mas é essa a base!!!!!




app.listen(process.env.PORTA, (request, response) => {//<= verifica constantemente se a porta 8000 teve atualizações de requerimento
    console.log(`Servidor rodando:http://127.0.0.1:${process.env.PORTA}`); //<= usa crase para que a porta seja uma variavel e nao uma string!

});