import { Router } from "express";
import {extractData} from '../controller/prompt.controller';

const router = Router();

router.post('/',extractData);

export default router;