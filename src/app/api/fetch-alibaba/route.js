export async function POST(req) {
  try {
    const { url, query } = await req.json();

    let targetUrl = typeof url === "string" ? url.trim() : "";
    if (targetUrl) {
      targetUrl = targetUrl.replace("://m.alibaba.com", "://www.alibaba.com");
    }

    // If query is provided without targetUrl
    if (!targetUrl && query && typeof query === "string") {
      const trimmedQuery = query.trim();
      return Response.json(
        {
          success: false,
          requiresVerification: true,
          searchUrl: `https://www.alibaba.com/trade/search?SearchText=${encodeURIComponent(trimmedQuery)}`,
          error: `Alibaba protects search queries with anti-bot verification. Please open the search tab, copy the product link, and click 'Paste & Fetch'.`,
        },
        { status: 422 }
      );
    }

    if (!targetUrl) {
      return Response.json(
        {
          success: false,
          error: "A valid Alibaba product URL or product query is required.",
        },
        { status: 400 }
      );
    }

    // Fetch the Alibaba product page with browser-like headers
    const response = await fetch(targetUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        "Cache-Control": "no-cache",
        Pragma: "no-cache",
      },
    });

    if (!response.ok) {
      return Response.json(
        {
          success: false,
          error: `Failed to fetch Alibaba page (HTTP Status ${response.status}).`,
        },
        { status: 400 }
      );
    }

    const html = await response.text();

    // 1. Primary Strategy: Extract high-resolution images from structured media items
    let images = [];
    const bigImageMatches = [
      ...html.matchAll(/"imageUrl"\s*:\s*\{\s*"big"\s*:\s*"([^"]+)"/g),
    ].map((m) => m[1]);

    if (bigImageMatches.length > 0) {
      images = bigImageMatches;
    } else {
      // 2. Secondary Strategy: Extract imagePathList
      const imagePathMatch = html.match(/"imagePathList"\s*:\s*(\[[^\]]+\])/);
      if (imagePathMatch) {
        try {
          const list = JSON.parse(imagePathMatch[1]);
          if (Array.isArray(list) && list.length > 0) {
            images = list.map((img) =>
              typeof img === "string" ? img.replace(/_[0-9]+x[0-9]+.*$/i, "") : img
            );
          }
        } catch {
          // ignore json parse error
        }
      }

      // 3. Fallback Strategy: Find all product CDN images (/kf/)
      if (images.length === 0) {
        const kfMatches =
          html.match(
            /https?:\/\/[a-zA-Z0-9_\-\.]+\.alicdn\.com\/kf\/[a-zA-Z0-9_\-]+\.(?:jpg|jpeg|png|webp)/gi
          ) || [];
        images = [
          ...new Set(kfMatches.map((u) => u.replace(/_[0-9]+x[0-9]+.*$/i, ""))),
        ];
      }
    }

    // Clean and normalize URLs (ensure protocol exists)
    const cleanedImages = [
      ...new Set(
        images.map((img) => {
          let u = img.trim();
          if (u.startsWith("//")) u = `https:${u}`;
          return u;
        })
      ),
    ];

    if (cleanedImages.length === 0) {
      return Response.json(
        {
          success: false,
          error:
            "No product images could be extracted from this Alibaba link. Please verify the URL or enter images manually.",
        },
        { status: 404 }
      );
    }

    // Extract product title if available
    let title = "";
    const subjectMatch = html.match(/"subject"\s*:\s*"([^"]+)"/i);
    if (subjectMatch) {
      title = subjectMatch[1];
    } else {
      const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
      if (h1Match) {
        title = h1Match[1].replace(/<[^>]+>/g, "").trim();
      }
    }

    const thumbnail = cleanedImages[0];
    const otherImages = cleanedImages.slice(1, 3); // 2 other images

    return Response.json({
      success: true,
      productUrl: targetUrl,
      title: title || "",
      thumbnail,
      otherImages,
      allImages: cleanedImages,
    });
  } catch (error) {
    console.error("Alibaba scraping error:", error);
    return Response.json(
      {
        success: false,
        error: error.message || "An unexpected error occurred while fetching product data.",
      },
      { status: 500 }
    );
  }
}
