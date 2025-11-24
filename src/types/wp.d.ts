export type WPType = 'a' | 's'; // animated | static

export interface WPItem {
  id: string;
  title: string;
  slug: string;
  type: WPType;
  category: string;
  tags: string[];
  preview: {
    avif: string;
    webp: string;
    png: string;
  };
  gif?: string; // only for animated
  files: {
    '4k': string;
    '2k': string;
    '1080p': string;
  };
  taskbar?: string; // json file
  menu?: string; // json file
  combo?: string; // preview image
}

export interface WPCategory {
  id: string;
  name: string;
  slug: string;
}
