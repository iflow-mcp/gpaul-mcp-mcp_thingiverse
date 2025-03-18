// Thingiverse Search Response Interface

export interface ThingiverseSearchResponse {
  total: number;
  hits: Thing[];
}

export interface Thing {
  id: number;
  name: string;
  thumbnail: string;
  url: string;
  public_url: string;
  creator: UserSummary;
  added: string; // ISO date-time format
  modified: string; // ISO date-time format
  is_published: number; // 0 or 1
  is_wip: number; // 0 or 1
  is_featured: boolean;
  is_nsfw: boolean | null;
  is_ai: boolean | null;
  like_count: number;
  is_liked: boolean;
  collect_count: number;
  is_collected: boolean;
  comment_count: number;
  is_watched: boolean;
  default_image: ImageSummary | null;
  description: string;
  instructions: string;
  description_html: string;
  instructions_html: string;
  details: string;
  details_parts: any[]; // Object array without specific structure
  edu_details: string;
  edu_details_parts: any[] | null; // Object array without specific structure
  license: string;
  allows_derivatives: boolean;
  files_url: string;
  images_url: string;
  likes_url: string;
  ancestors_url: string;
  derivatives_url: string;
  tags_url: string;
  tags: Tag[];
  categories_url: string;
  file_count: number;
  is_purchased: number; // 0 or 1
  app_id: number | null;
  download_count: number;
  view_count: number;
  education?: {
    grades: any[];
    subjects: any[];
  };
  remix_count: number;
  make_count: number;
  app_count: number;
  root_comment_count: number;
  moderation: string | null;
  is_derivative: boolean;
  ancestors: any[]; // Array without specific structure
  can_comment: boolean;
  type_name: string;
  is_banned: boolean;
  is_comments_disabled: boolean;
  needs_moderation: number; // 0 or 1
  is_decoy: number; // 0 or 1
  zip_data?: {
    files: {
      name: string;
      url: string;
    }[];
  };
}
