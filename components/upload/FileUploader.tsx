'use client'

import { useState } from 'react'
import { useI18n } from '@/components/providers/I18nProvider'
import { PhotoIcon } from '@heroicons/react/24/outline'

interface FileUploaderProps {
  folder?: string
  accept?: string
  onUploaded?: (result: { url: string; key: string }) => void
  className?: string
  buttonText?: string
  variant?: 'button' | 'avatar' | 'image'
  currentImageUrl?: string
  disabled?: boolean
}

export default function FileUploader({ 
  folder = 'uploads', 
  accept, 
  onUploaded, 
  className = '', 
  buttonText,
  variant = 'button',
  currentImageUrl,
  disabled = false
}: FileUploaderProps) {
  const { t } = useI18n()
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const defaultButtonText = buttonText || (variant === 'avatar' ? t('upload.avatar') : variant === 'image' ? t('upload.image') : t('upload.file'))

  const handleChange: React.ChangeEventHandler<HTMLInputElement> = async (e) => {
    const file = e.target.files?.[0]
    if (!file || disabled) return

    // 파일 크기 검증 (최대 10MB)
    const maxSize = 10 * 1024 * 1024
    if (file.size > maxSize) {
      setError(t('upload.fileTooLarge'))
      e.target.value = ''
      return
    }

    // 파일 타입 검증
    if (accept) {
      const acceptedTypes = accept.split(',').map(t => t.trim())
      const fileType = file.type
      const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase()
      
      const isAccepted = acceptedTypes.some(accepted => 
        accepted === fileType || 
        accepted === fileExtension ||
        accepted.startsWith('.') && fileExtension === accepted
      )
      
      if (!isAccepted) {
        setError(t('upload.invalidFileType'))
        e.target.value = ''
        return
      }
    }

    setIsUploading(true)
    setError(null)
    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename: file.name, contentType: file.type, folder })
      })
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}))
        throw new Error(errorData.message || t('upload.uploadFailed'))
      }
      
      const { uploadUrl, publicUrl, key } = await res.json()

      const putResp = await fetch(uploadUrl, {
        method: 'PUT',
        headers: { 'Content-Type': file.type },
        body: file,
      })
      
      if (!putResp.ok) throw new Error(t('upload.uploadFailed'))

      onUploaded?.({ url: publicUrl, key })
    } catch (err: any) {
      setError(err?.message || t('upload.uploadError'))
    } finally {
      setIsUploading(false)
      e.target.value = ''
    }
  }

  if (variant === 'avatar') {
    return (
      <div className={className}>
        <div className="relative inline-block">
          <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-gray-200 bg-gray-100">
            {currentImageUrl ? (
              <img src={currentImageUrl} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <PhotoIcon className="w-8 h-8 sm:w-12 sm:h-12 text-gray-400" />
              </div>
            )}
          </div>
          <label
            className={`absolute -bottom-2 -right-2 bg-blue-600 text-white rounded-full p-2 sm:p-2.5 hover:bg-blue-700 cursor-pointer transition-colors ${
              disabled || isUploading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <PhotoIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            <input 
              type="file" 
              accept={accept || 'image/*'} 
              onChange={handleChange} 
              className="hidden" 
              disabled={disabled || isUploading}
            />
          </label>
          {isUploading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-full">
              <span className="text-white text-xs sm:text-sm">{t('upload.uploading')}</span>
            </div>
          )}
        </div>
        {error && <p className="mt-2 text-xs sm:text-sm text-red-600">{error}</p>}
      </div>
    )
  }

  if (variant === 'image') {
    return (
      <div className={className}>
        <label
          className={`block w-full border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6 text-center cursor-pointer hover:border-blue-400 transition-colors ${
            disabled || isUploading ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          <input 
            type="file" 
            accept={accept || 'image/*'} 
            onChange={handleChange} 
            className="hidden" 
            disabled={disabled || isUploading}
          />
          {currentImageUrl ? (
            <div className="relative">
              <img src={currentImageUrl} alt="Upload" className="max-h-48 sm:max-h-64 mx-auto rounded-lg" />
              <div className="mt-4 text-sm text-gray-600">{t('upload.clickToReplace')}</div>
            </div>
          ) : (
            <>
              <PhotoIcon className="mx-auto h-12 w-12 sm:h-16 sm:w-16 text-gray-400" />
              <div className="mt-4">
                <span className="text-sm sm:text-base font-medium text-blue-600">{isUploading ? t('upload.uploading') : defaultButtonText}</span>
              </div>
              <p className="mt-2 text-xs sm:text-sm text-gray-500">{t('upload.uploadHint')}</p>
            </>
          )}
        </label>
        {error && <p className="mt-2 text-xs sm:text-sm text-red-600">{error}</p>}
      </div>
    )
  }

  return (
    <div className={className}>
      <label className={`inline-flex items-center justify-center px-3 py-2 sm:px-4 sm:py-2.5 bg-blue-600 text-white text-sm sm:text-base rounded-md hover:bg-blue-700 cursor-pointer transition-colors ${
        disabled || isUploading ? 'opacity-50 cursor-not-allowed' : ''
      }`}>
        <input 
          type="file" 
          accept={accept} 
          onChange={handleChange} 
          className="hidden" 
          disabled={disabled || isUploading}
        />
        {isUploading ? t('upload.uploading') : defaultButtonText}
      </label>
      {error && <p className="mt-2 text-xs sm:text-sm text-red-600">{error}</p>}
    </div>
  )
}


