const mongoose = require('mongoose');

//Viet ham connect de ket not
//File co nhieu ham va ham nay ten la connect
module.exports.connect = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Connect success!");
    } catch (error) {
        console.log("Connect error!");
    };
}

