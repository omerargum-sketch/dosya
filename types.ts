export interface ImageFile {
  file: File;
  base64: string;
  mimeType: string;
  url: string;
}

export interface EditFeature {
  id: string;
  name: string;
  prompt: string;
}
