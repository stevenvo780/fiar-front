import axios from '@utils/axios';
import { AxiosResponse } from 'axios';
import { Client } from '@utils/types';

const TEXT_FIELDS = ['name', 'lastname', 'document', 'email', 'phone', 'city', 'state', 'direction', 'trusted', 'blocked'] as const;
const NUMBER_FIELDS = ['credit_limit', 'current_balance'] as const;

// The server rejects unknown fields (id, dates...), so only the editable ones are sent.
const toPayload = (client: Client): Record<string, unknown> => {
  const payload: Record<string, unknown> = {};
  TEXT_FIELDS.forEach((key) => {
    if (client[key] !== undefined && client[key] !== null) payload[key] = client[key];
  });
  NUMBER_FIELDS.forEach((key) => {
    const value: unknown = client[key];
    if (value !== undefined && value !== null && value !== '') payload[key] = Number(value);
  });
  return payload;
};

// accountFilter and debtSort travel with the exact text the server expects ("En deuda"...).
export const getClientAPI = (page: number = 1, limit: number = 50, search: string = '', accountFilter: string = '', debtSort: string = ''): Promise<AxiosResponse<{ data: Client[], total: number, page: number, last_page: number }>> => {
  const params: Record<string, string | number> = { page, limit };
  if (search) params.search = search;
  if (accountFilter) params.accountFilter = accountFilter;
  if (debtSort) params.debtSort = debtSort;
  return axios.get('/clients', { params });
};

export const getClientByIdAPI = (id: number): Promise<AxiosResponse<Client>> => {
  return axios.get(`/clients/${id}`);
};

export const createClientAPI = (client: Client): Promise<AxiosResponse<Client>> => {
  return axios.post('/clients', toPayload(client));
};

export const updateClientAPI = (id: number, client: Client): Promise<AxiosResponse<Client>> => {
  return axios.put(`/clients/${id}`, toPayload(client));
};

export const deleteClientAPI = (id: number): Promise<AxiosResponse<void>> => {
  return axios.delete(`/clients/${id}`);
};

export const getLabelsAPI = (): Promise<AxiosResponse<string[]>> => {
  return axios.get('/clients/labels');
};

export const uploadClientAPI = (data: { filename: string }): Promise<AxiosResponse<any>> => {
  return axios.post('/clients/massive', data);
};
