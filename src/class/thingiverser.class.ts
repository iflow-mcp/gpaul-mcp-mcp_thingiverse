import { Category } from '@/types/category';
import { ThingFile } from '@/types/files';
import { Thing, ThingiverseSearchResponse } from '@/types/things';
import axios, { AxiosError, AxiosRequestConfig } from 'axios';

export default class Thingiverser {
  private readonly baseUrl = 'https://api.thingiverse.com';
  private readonly defaultHeaders: Record<string, string>;

  constructor(appToken: string) {
    if (!appToken) {
      throw new Error('App token is required for Thingiverse API');
    }

    this.defaultHeaders = {
      Authorization: `Bearer ${appToken}`,
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
      Host: 'api.thingiverse.com',
      Accept: 'application/json',
    };
  }

  private async makeRequest<T>(config: AxiosRequestConfig): Promise<T | string> {
    try {
      const response = await axios({
        ...config,
        headers: {
          ...this.defaultHeaders,
          ...config.headers,
        },
      });

      return response.data as T;
    } catch (error) {
      console.error(`API request failed: ${config.url}`);

      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;

        if (axiosError.response) {
          const statusCode = axiosError.response.status;

          return `API Error (${statusCode})`;
        } else if (axiosError.request) {
          return 'No response received from Thingiverse API';
        } else {
          return `Request setup error: ${axiosError.message}`;
        }
      }

      return `Unknown error: ${String(error)}`;
    }
  }

  public async searchThings(
    term: string,
    categoryId?: string,
  ): Promise<ThingiverseSearchResponse | string> {
    const url = categoryId
      ? `${this.baseUrl}/search/${term}/?type=things&category_id=${categoryId}&sort=relevant`
      : `${this.baseUrl}/search/${term}/?type=things&sort=relevant`;

    return this.makeRequest<ThingiverseSearchResponse>({
      method: 'get',
      url,
    });
  }

  public async getFilesFromThing(thingId: number): Promise<ThingFile[] | string> {
    return this.makeRequest<ThingFile[]>({
      method: 'get',
      url: `${this.baseUrl}/things/${thingId}/files`,
    });
  }

  public async getRandomThings(): Promise<Thing[] | string> {
    return this.makeRequest<Thing[]>({
      method: 'get',
      url: `${this.baseUrl}/things/0/random`,
    });
  }

  public async getCategories(): Promise<Category[] | string> {
    return this.makeRequest<Category[]>({
      method: 'get',
      url: `${this.baseUrl}/categories?page=1&per_page=30`,
    });
  }

  public async getRandomThingsFromCategory(slug: string): Promise<Thing[] | string> {
    return this.makeRequest<Thing[]>({
      method: 'get',
      url: `${this.baseUrl}/categories/${slug}/things?page=1&per_page=30`,
    });
  }

  public async getThingById(thingId: number): Promise<Thing | string> {
    return this.makeRequest<Thing>({
      method: 'get',
      url: `${this.baseUrl}/things/${thingId}`,
    });
  }
}
