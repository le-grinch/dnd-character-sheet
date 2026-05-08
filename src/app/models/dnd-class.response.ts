import { DndResponseResult } from "./dnd-response"

export class DndClassResponse extends DndResponseResult {
    subclasses: DndResponseResult[] = [];
}