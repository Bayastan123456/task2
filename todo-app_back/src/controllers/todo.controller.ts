import { Request, Response } from "express";
import prisma from "../prisma/prisma";

export const getTodos = async (req: Request, res: Response) => {
  const todos = await prisma.todo.findMany();
  res.json(todos);
};
export const createTodo = async (req: Request, res: Response) => {
  const { text } = req.body;
  const todo = await prisma.todo.create({
    data: { text },
  });
  res.json(todo);
};
export const updateTodo = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { text, completed } = req.body;
  const todo = await prisma.todo.update({
    where: { id },
    data: { text, completed },
  });
  res.json(todo);
};
export const deleteTodo = async (req: Request, res: Response) => {
  const { id } = req.params;
  const todo = await prisma.todo.delete({
    where: { id },
  });
  res.json(todo);
};
