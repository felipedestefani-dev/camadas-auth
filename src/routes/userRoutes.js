import { Router } from "express";
import userController from "../controllers/userController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const userRoutes = Router();


userRoutes.get('/', authMiddleware, userController.selecionar);
userRoutes.post('/', userController.criar);
userRoutes.delete('/',  userController.excluir);
userRoutes.put('/:id',  userController.atualizar);

export default userRoutes;