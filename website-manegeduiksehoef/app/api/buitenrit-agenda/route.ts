import { NextResponse } from 'next/server'
import { getBlockedOrFullDates, syncFutureAgendaCapacity } from '@/lib/buitenrit-db'

export async function GET() {
  try {
    await syncFutureAgendaCapacity()
    const dates = await getBlockedOrFullDates()
    return NextResponse.json({ dates })
  } catch (error) {
    console.error('Public agenda error:', error)
    return NextResponse.json({ dates: [] })
  }
}
