export interface ResultDTO<T = any> {
    status: boolean;
    message: string;
    data?: T;
}
