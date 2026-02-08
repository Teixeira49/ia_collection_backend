export class CreateIaModelDto {
    name: string;
    description: string;
    powered_by?: number;
    develop_by?: string;
    image_url?: string;

    categoryIds?: number[];
    interfaceIds?: number[];
}
