const fs = require("fs");

const registrar = (nombre, edad, animal, color, enfermedad) => {
  const data = fs.readFileSync("citas.json", "utf8");

  const citas = JSON.parse(data);



  const cita = { nombre, edad, animal, color, enfermedad };
  citas.push(cita);



  fs.writeFileSync("citas.json", JSON.stringify(citas, null, 2), "utf8");
  console.log("Cita registrada:", cita);

};

const leer = () => {

    
  const data = fs.readFileSync("citas.json", "utf8");
  const citas = JSON.parse(data);

  console.log("Listado de citas:");
  console.log(citas);
};

module.exports = { registrar, leer };