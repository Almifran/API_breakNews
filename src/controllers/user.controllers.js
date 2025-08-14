/*const helloWord = (req,res) =>{
    res.send("Hello word!")
}
module.exports = {helloWord};*/
const creat = (req,res)=>{
    //const corpo = req.body;
    //fazendo a desestruturacao do body para ter acesso aos parametros vindo do formulario formulario
    const {name,password,email,userName} = req.body;
    if( !name || !password || !email || !userName){
        //O status(400) significa ma requisicao ou que os parametros enviados pelo cliente sao invalidos
        res.status(400).send({"mensagem" : "Preencha todos os capos para continuar"})
    }
    //O status(201) significa que algo foi criado
    res.status(201).send({
        user: {
            name,
            password,
            email,
            userName
        },
        mensagem:"Usuario cliado com sucesso"
    });
}
module.exports = {creat};