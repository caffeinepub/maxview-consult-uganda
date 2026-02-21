import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactForm {
    id: bigint;
    country: string;
    subject: string;
    name: string;
    email: string;
    message: string;
    timestamp: bigint;
    phone: string;
}
export interface backendInterface {
    addContactForm(name: string, phone: string, email: string, country: string, subject: string, message: string): Promise<void>;
    getAllContactForms(): Promise<Array<ContactForm>>;
    getContactFormById(id: bigint): Promise<ContactForm>;
}
