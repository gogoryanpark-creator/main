import { NextRequest, NextResponse } from 'next/server'
import { PutObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import { getBucket, getPublicBaseUrl, getS3Client } from '@/lib/storage'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { ALLOWED_IMAGE_TYPES, ALLOWED_FOLDERS, DEFAULT_UPLOAD_CONFIG, type UploadResponse } from '@/lib/types/upload'

export async function POST(req: NextRequest) {
  try {
    // 인증 체크
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const { filename, contentType, folder = 'uploads' } = await req.json()
    if (!filename || !contentType) {
      return NextResponse.json({ message: 'filename and contentType are required' }, { status: 400 })
    }

    // 폴더 검증
    if (!ALLOWED_FOLDERS.includes(folder)) {
      return NextResponse.json({ message: 'Invalid folder' }, { status: 400 })
    }

    // 파일 타입 검증 (이미지만 허용)
    if (!ALLOWED_IMAGE_TYPES.includes(contentType)) {
      return NextResponse.json({ message: 'Invalid file type. Only images are allowed.' }, { status: 400 })
    }

    // 파일명 검증 (경로 조작 방지)
    const sanitizedFilename = filename.replace(/[^a-zA-Z0-9._-]/g, '_')
    if (sanitizedFilename !== filename) {
      return NextResponse.json({ message: 'Invalid filename' }, { status: 400 })
    }

    const s3 = getS3Client()
    const bucket = getBucket()
    // 사용자 ID와 타임스탬프를 포함한 고유 키 생성
    const userId = (session.user as any).id || session.user.email?.replace(/[^a-zA-Z0-9]/g, '_') || 'unknown'
    const timestamp = Date.now()
    const key = `${folder}/${userId}/${timestamp}_${sanitizedFilename}`

    const command = new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      ContentType: contentType,
      ACL: 'public-read',
    } as any)

    const url = await getSignedUrl(s3, command, { expiresIn: 60 })

    let publicUrl: string
    const cdnBase = getPublicBaseUrl()
    if (cdnBase) {
      publicUrl = `${cdnBase.replace(/\/$/, '')}/${key}`
    } else {
      const endpoint = process.env.S3_PUBLIC_ENDPOINT || process.env.S3_ENDPOINT
      const forcePathStyle = process.env.S3_FORCE_PATH_STYLE === 'true'
      if (forcePathStyle) {
        publicUrl = `${endpoint?.replace(/\/$/, '')}/${bucket}/${key}`
      } else {
        // virtual host style
        const host = endpoint?.replace(/^https?:\/\//, '')?.replace(/\/$/, '')
        publicUrl = `https://${bucket}.${host}/${key}`
      }
    }

    const response: UploadResponse = { uploadUrl: url, publicUrl, key }
    return NextResponse.json(response)
  } catch (error) {
    console.error('Upload presign error:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}


