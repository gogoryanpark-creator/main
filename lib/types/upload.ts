// 파일 업로드 관련 타입 정의

export interface UploadResponse {
  uploadUrl: string
  publicUrl: string
  key: string
}

export interface FileUploadResult {
  url: string
  key: string
}

export interface UploadError {
  message: string
  code?: string
}

// 허용된 파일 타입
export const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/gif',
  'image/webp'
] as const

export type AllowedImageType = typeof ALLOWED_IMAGE_TYPES[number]

// 허용된 폴더
export const ALLOWED_FOLDERS = [
  'uploads',
  'avatars',
  'campaigns',
  'portfolio'
] as const

export type AllowedFolder = typeof ALLOWED_FOLDERS[number]

// 파일 업로드 설정
export interface UploadConfig {
  maxFileSize: number // 바이트 단위
  allowedTypes: readonly string[]
  allowedFolders: readonly string[]
}

export const DEFAULT_UPLOAD_CONFIG: UploadConfig = {
  maxFileSize: 10 * 1024 * 1024, // 10MB
  allowedTypes: ALLOWED_IMAGE_TYPES,
  allowedFolders: ALLOWED_FOLDERS,
}

