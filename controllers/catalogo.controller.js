import * as scatalogo from "../services/catalogo.service.js";

export const getAll_original = function(req, res) {
    console.log("------------controller------------");
    //res.send(arrAutomoviles);
    const automoviles= scatalogo.getAll_original();
    console.log("luego de llamar a scatalogo.getAll_original()");
    console.log(automoviles);
    res.send(automoviles);
}

export const getAll = function(req, res) {
    console.log("------------controller------------");
    scatalogo.getAll()
    .then(automoviles => {
        console.log("... despues de scatalogo.getAll()");
        res.json(automoviles || []);
    })
    .catch(err => {
        res.status(500).json({"error":"Error obteniendo registros"});
    });
};