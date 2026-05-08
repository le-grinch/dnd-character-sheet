export class DndResponse {
    count: number | null = null;
    results: DndResponseResult[] = [];
}

export class DndResponseResult {
    index: string | null = null;
    name: string | null = null;
    url: string | null = null;
    updated_at: string | null = null;
}