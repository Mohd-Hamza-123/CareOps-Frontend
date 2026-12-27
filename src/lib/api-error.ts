export class ApiError extends Error {
    public status: number;
    public errors?: {
        fieldErrors?: Record<string, string[]>;
        formErrors?: string[];
    };

    constructor(
        message: string,
        status: number,
        errors?: {
            fieldErrors?: Record<string, string[]>;
            formErrors?: string[];
        }
    ) {
        super(message);
        this.name = "ApiError";
        this.status = status;
        this.errors = errors;
    }
}