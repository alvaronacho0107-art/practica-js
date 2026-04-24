const express = require ('express');

const app =express();
const PORT =3000;
app.use(express.urlencoded({extended:true}))
app.use(express.static('.'));

app.get('/',(req,res)=>{
    res.sendFile(__dirname + '/index.html');
});

app.post('/resultado',(req,res)=>{
    const {color,email,fecha,numero,contraseña}=req.body;

    console.log('datos recibidos');
    console.log('color:', color )
    console.log('email:', email);
    console.log('fecha: ', fecha);
    console.log('numero:', numero)
    console.log('contraseña:', contraseña)
});

app.listen(PORT,()=>{
    console.log('servidor corriendo')
});