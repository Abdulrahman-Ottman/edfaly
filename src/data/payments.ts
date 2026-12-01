import { getCatalogData } from '@/lib/admin-store';
export const getPaymentMethods = () => getCatalogData().paymentMethods ?? [];
export const getPaymentMethod = (id: string) => getPaymentMethods().find(method => method.id === id);
