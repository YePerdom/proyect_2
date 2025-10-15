import { Router } from "express";
import { register } from "../controllers/auth.controller";
import { validateDto } from "../middlewares/validateDTO";
import { RegisterDto } from "../dtos/auth.dto";

const router = Router();

router.post('/register', validateDto(RegisterDto), register );

export default router;