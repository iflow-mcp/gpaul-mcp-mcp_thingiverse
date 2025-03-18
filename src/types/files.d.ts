export interface ThingFile {
  id: number;
  name: string;
  size: number;
  url: string;
  public_url: string;
  download_url: string;
  threejs_url: string;
  thumbnail: string;
  default_image: ImageSummary | null;
  date: string; // Format: "YYYY-MM-DD HH:MM:SS"
  formatted_size: string; // Example: "10 mb"
  meta_data: any[]; // The API doesn't specify the structure
  download_count: number;
  direct_url: string | null; // Will be null if not in the 'printable' file list
}

export interface ImageSummary {
  id: number;
  url: string;
  name: string;
  sizes: ImageSize[];
  added: string; // ISO date-time format
}

export interface ImageSize {
  type: string;
  size: string;
  url: string;
}
