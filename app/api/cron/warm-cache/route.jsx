import { NextResponse } from "next/server";

export async function GET(request) {
  const startTime = Date.now();
  
  try {
    const authHeader = request.headers.get('authorization');
    const cronSecret = process.env.CRON_SECRET;
    
    // DEBUG LOGGING - Remove after fixing
    console.log('🔍 Debug Info:');
    console.log('Auth Header:', authHeader);
    console.log('Cron Secret:', cronSecret);
    console.log('Expected:', `Bearer ${cronSecret}`);
    console.log('Match:', authHeader === `Bearer ${cronSecret}`);
    
    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      const vercelCronHeader = request.headers.get('x-vercel-cron');
      if (!vercelCronHeader) {
        return NextResponse.json(
          { 
            error: 'Unauthorized',
            // Temporary debug info
            debug: {
              hasAuth: !!authHeader,
              hasSecret: !!cronSecret,
              authLength: authHeader?.length,
              secretLength: cronSecret?.length
            }
          },
          { status: 401 }
        );
      }
    }

    // Get base URL
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || (process.env.VERCEL_URL 
      ? `https://${process.env.VERCEL_URL}` 
      : 'http://localhost:3000');

    console.log('🔥 Cache warming started...');

    // Fetch all products to warm the cache
    const productsResponse = await fetch(`${baseUrl}/api/products`, {
      cache: 'no-store', // Force fresh fetch to warm cache
      headers: {
        'x-cache-warm': 'true', // Mark this as a cache warming request
      },
    });

    if (!productsResponse.ok) {
      throw new Error(`Failed to warm products cache: ${productsResponse.status}`);
    }

    const productsData = await productsResponse.json();
    const productCount = productsData.products?.length || 0;

    const duration = Date.now() - startTime;

    console.log(`✅ Cache warming completed in ${duration}ms. ${productCount} products cached.`);

    return NextResponse.json({
      success: true,
      message: 'Cache warmed successfully',
      productsWarmed: productCount,
      durationMs: duration,
      timestamp: new Date().toISOString(),
    }, {
      headers: {
        'Cache-Control': 'no-store',
      },
    });

  } catch (error) {
    console.error('❌ Cache warming failed:', error);

    return NextResponse.json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString(),
    }, {
      status: 500,
      headers: {
        'Cache-Control': 'no-store',
      },
    });
  }
}

// Allow POST as well for manual triggering
export async function POST(request) {
  return GET(request);
}
