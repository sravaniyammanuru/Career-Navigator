import { Router, type IRouter } from "express";
import healthRouter from "./health";
import careersRouter from "./careers";
import chatRouter from "./chat";
import registrationsRouter from "./registrations";
import adminRouter from "./admin";
import paymentsRouter from "./payments";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/careers", careersRouter);
router.use("/chat", chatRouter);
router.use("/registrations", registrationsRouter);
router.use("/admin", adminRouter);
router.use("/payments", paymentsRouter);

export default router;
