import { type NextRequest, NextResponse } from "next/server"

// Mock cart storage - in real app, this would be in database/session
let cartItems: any[] = []

export async function GET() {
  return NextResponse.json({ items: cartItems })
}

export async function POST(request: NextRequest) {
  const { productId, quantity = 1 } = await request.json()

  const existingItem = cartItems.find((item) => item.productId === productId)

  if (existingItem) {
    existingItem.quantity += quantity
  } else {
    cartItems.push({
      id: Date.now().toString(),
      productId,
      quantity,
      addedAt: new Date().toISOString(),
    })
  }

  return NextResponse.json({ success: true, items: cartItems })
}

export async function PUT(request: NextRequest) {
  const { itemId, quantity } = await request.json()

  const item = cartItems.find((item) => item.id === itemId)
  if (item) {
    item.quantity = quantity
  }

  return NextResponse.json({ success: true, items: cartItems })
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const itemId = searchParams.get("itemId")

  if (itemId) {
    cartItems = cartItems.filter((item) => item.id !== itemId)
  } else {
    cartItems = [] // Clear entire cart
  }

  return NextResponse.json({ success: true, items: cartItems })
}
