import { Category } from '@/types/category';
import { ThingFile } from '@/types/files';
import { Thing, ThingiverseSearchResponse } from '@/types/things';
import axios, { AxiosError } from 'axios';

export default class Thingiverser {
  constructor(appToken: string) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${appToken}`;
    axios.defaults.headers.common['User-Agent'] =
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36';
  }

  public async searchThings(
    term: string,
    categoryId?: string,
  ): Promise<ThingiverseSearchResponse | string> {
    const url = categoryId
      ? `https://api.thingiverse.com/search/${term}/?type=things&category_id=${categoryId}&sort=relevant`
      : `https://api.thingiverse.com/search/${term}/?type=things&sort=relevant`;

    try {
      const response = await axios({
        method: 'get',
        url: url,
        headers: {
          Accept: 'application/json',
        },
      });

      return response.data as ThingiverseSearchResponse;
    } catch (error: AxiosError | unknown) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      }
      return 'An Error occurred';
    }
  }

  public async getFilesFromThing(thingId: number): Promise<ThingFile[] | string> {
    try {
      const response = await axios({
        method: 'get',
        url: `https://api.thingiverse.com/things/${thingId}/files`,
        headers: {
          Accept: 'application/json',
        },
      });

      return response.data as ThingFile[];
    } catch (error: AxiosError | unknown) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      }
      return 'An Error occurred';
    }
  }

  public async getRandomThings(): Promise<Thing[] | string> {
    try {
      const response = await axios({
        method: 'get',
        url: `https://api.thingiverse.com/things/0/random`,
        headers: {
          Accept: 'application/json',
        },
      });

      return response.data as Thing[];
    } catch (error: AxiosError | unknown) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      }
      return 'An Error occurred';
    }
  }

  public async getCategories(): Promise<Category[] | string> {
    try {
      const response = await axios({
        method: 'get',
        url: `https://api.thingiverse.com/categories?page=1&per_page=30`,
        headers: {
          Accept: 'application/json',
        },
      });

      return response.data as Category[];
    } catch (error: AxiosError | unknown) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      }
      return 'An Error occurred';
    }
  }

  public async getRandomThingsFromCategory(slug: string): Promise<Thing[] | string> {
    try {
      const response = await axios({
        method: 'get',
        url: `https://api.thingiverse.com/categories/${slug}/things?page=1&per_page=30`,
        headers: {
          Accept: 'application/json',
        },
      });

      return response.data as Thing[];
    } catch (error: AxiosError | unknown) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      }
      return 'An Error occurred';
    }
  }
}
