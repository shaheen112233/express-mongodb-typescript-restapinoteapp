import { Request, Response } from "express";
import { Model } from "mongoose";

export class BaseController {
  
  constructor(private model: Model<any>) {}

  async getAll(req: Request, res: Response) {
    try {
      const items = await this.model.find();
      res.status(200).json(items);
    } catch (error) {
      res.status(500).json({ error:"error " });
    }
  }

  async getOne(req: Request, res: Response) {
    try {
      const item = await this.model.findById(req.params.id);
      if (!item) return res.status(404).json({ error: "not found " });
      res.status(200).json(item);
    } catch (error) {
      res.status(500).json({ error: "error " });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const newItem = await this.model.create(req.body);
      res.status(201).json(newItem);
    } catch (error) {
      res.status(400).json({ error: "  expired" });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const updatedItem = await this.model.findByIdAndUpdate(
        req.params.id, 
        req.body, 
        { new: true }
      );
      if (!updatedItem) return res.status(404).json({ error: "not found " });
      res.status(200).json(updatedItem);
    } catch (error) {
      res.status(400).json({ error: "faild " });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const deletedItem = await this.model.findByIdAndDelete(req.params.id);
      if (!deletedItem) return res.status(404).json({ error: "not found " });
      res.status(200).json({ message:"succeded" });
    } catch (error) {
      res.status(500).json({ error: "faild" });
    }
  }
}