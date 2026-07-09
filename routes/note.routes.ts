import { Router } from "express";
import { NoteController } from "../controllers/NoteController";

const router = Router();
const noteCtrl = new NoteController();


router.get("/", noteCtrl.getAll.bind(noteCtrl));
router.get("/:id", noteCtrl.getOne.bind(noteCtrl));
router.post("/", noteCtrl.create.bind(noteCtrl));
router.put("/:id", noteCtrl.update.bind(noteCtrl));
router.delete("/:id", noteCtrl.delete.bind(noteCtrl));

export default router;