
import { Router } from "express";
import { mydata } from "./Controller.js";

const router = Router();
router.get("/resData", mydata);
export default router;

