const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
        process.env.MONGO_URI || "mongodb+srv://jannik_db_user:Q7vst1sr3naQiwO1@mcd.qyouxtd.mongodb.net/legekrogen",
    );

    // Hvis forbindelsen lykkes, log besked med host navn
    console.log(`MongoDB Connected: ${conn.connection.host} `);
  } catch (error) {

    // Hvis der sker en fejl, log fejlbesked og afslut programmet
    console.error(`MongoDB Fejl: ${error.message}`);

    //Koden (1) betyder en fejltilstand. Process.exit stopper programmet med det samme, uden at vente.
    process.exit(1);
  }
};

// Eksporterer connectDB funktionen som module
module.exports = connectDB;
