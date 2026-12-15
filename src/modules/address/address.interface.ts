export interface AddressPayload {
    label?: string;
    recipient_name?: string;
    phone?: string;
    address_line?: string;
    city?: string;
    postal_code?: string;
    latitude?: number | null;
    longitude?: number | null;
    is_default?: boolean;
}