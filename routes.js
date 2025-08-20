import _express from "express";
import rcatalogo from "./routes/catalogo.routes.js"
import rseguridad from "./routes/seguridad.routes.js"

const router= _express.Router();

//... secciones ...
router.use('/catalogo', rcatalogo);
router.use('/seguridad', rseguridad);

export default router;

