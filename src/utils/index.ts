import { projects } from "@/lib/data/projects";
import { IProject } from "@/types";

export async function getProductById(id: string) {
  const project = projects.find((p) => Number(p.id) === Number(id));
  return project ?? null;
}

export function pickByIndexes(arr: IProject[], indexes: number[]) {
  return arr.filter(item => indexes.includes(Number(item.id)));
}
