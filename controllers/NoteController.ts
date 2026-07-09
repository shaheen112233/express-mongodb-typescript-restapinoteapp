import { BaseController } from "./BaseController";
import { NoteModel } from "../models/Note";


export class NoteController extends BaseController {
  constructor() {
    super(NoteModel);
  }
}