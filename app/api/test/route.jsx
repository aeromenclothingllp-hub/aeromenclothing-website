// /app/api/test/route.js
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ 
    message: 'API is working!', 
    timestamp: new Date().toISOString() 
  });
}

export async function POST(request) {
  try {
    const body = await request.json();
    return NextResponse.json({ 
      message: 'POST request received successfully!', 
      receivedData: body 
    });
  } catch (error) {
    return NextResponse.json({ 
      message: 'Error parsing request', 
      error: error.message 
    }, { status: 400 });
  }
}