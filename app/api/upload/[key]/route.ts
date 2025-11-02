import { NextRequest, NextResponse } from 'next/server'
import { DeleteObjectCommand } from '@aws-sdk/client-s3'
import { getBucket, getS3Client } from '@/lib/storage'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function DELETE(
  req: NextRequest,
  { params }: { params: { key: string } }
) {
  try {
    // 인증 체크
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const { key } = params
    if (!key) {
      return NextResponse.json({ message: 'Key is required' }, { status: 400 })
    }

    // 사용자 ID 추출
    const userId = (session.user as any).id || session.user.email?.replace(/[^a-zA-Z0-9]/g, '_') || 'unknown'
    
    // 보안 체크: 사용자는 자신의 파일만 삭제할 수 있음
    const userPath = `${userId}/`
    if (!key.includes(userPath)) {
      return NextResponse.json({ message: 'Forbidden: You can only delete your own files' }, { status: 403 })
    }

    const s3 = getS3Client()
    const bucket = getBucket()

    const command = new DeleteObjectCommand({
      Bucket: bucket,
      Key: decodeURIComponent(key),
    })

    await s3.send(command)

    return NextResponse.json({ message: 'File deleted successfully' })
  } catch (error) {
    console.error('Delete file error:', error)
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 })
  }
}

