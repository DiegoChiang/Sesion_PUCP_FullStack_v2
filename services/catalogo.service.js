import pool from "../config/db.js"

export const getAll_original = function() {
    console.log("------------service------------");
    pool.query(
            'select a.id_automovil , a.nombre , a.precio , '+
            'm.nombre as marca, t.nombre as tipo  '+
            'from bdprueba.automovil a '+
            'inner join bdprueba.marca m on a.id_marca=m.id_marca '+
            'left join bdprueba.tipo t on a.id_tipo=t.id_tipo '+
            'where a.activo = true', (err, results, fields) =>{
                console.log("obtuve resultados de la BD");
                if (err) throw(err);
                else return results;
            });
};



export const getAll = function() {
    console.log("------------service------------");
    return new Promise( (resolve, reject) => {
        pool.query(
            'select a.id_automovil , a.nombre , a.precio , '+
            'm.nombre as marca, t.nombre as tipo  '+
            'from bdprueba.automovil a '+
            'inner join bdprueba.marca m on a.id_marca=m.id_marca '+
            'left join bdprueba.tipo t on a.id_tipo=t.id_tipo '+
            'where a.activo = true', (err, results, fields) =>{
                console.log(results);
                if (err) reject(err);
                else resolve(results);
            });
    });
};