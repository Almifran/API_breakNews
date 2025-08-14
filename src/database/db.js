// database.js
const mongoose = require('mongoose');

const connectDB =  () => {

   mongoose.connect("mongodb://localhost:27017/localhost:27017", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }).then(()=>{
    console.log('✅ MongoDB local conectado!');
  }).catch ((err)=> {
    console.log('❌ Erro na conexão: '+ err.message);
  })
};

module.exports = connectDB;