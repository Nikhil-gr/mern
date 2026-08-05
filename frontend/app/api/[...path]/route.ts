import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:4000";

async function proxyRequest(request: NextRequest, method: string) {
  const path = request.nextUrl.pathname.replace("/api", "");
  const searchParams = request.nextUrl.searchParams.toString();
  const url = `${BACKEND_URL}${path}${searchParams ? `?${searchParams}` : ""}`;

  const headers = new Headers(request.headers);
  headers.delete("host");
  const sessionToken = request.cookies.get("jwtToken")?.value;
  if (sessionToken && !headers.has("authorization")) {
    headers.set("authorization", `Bearer ${sessionToken}`);
  }

  const proxyOptions: RequestInit = {
    method,
    headers,
  };

  if (method !== "GET" && method !== "HEAD") {
    const body = await request.text();
    if (body) {
      proxyOptions.body = body;
    }
  }

  console.log(`Proxying ${method} request to: ${url}`);

  try {
    const response = await fetch(url, proxyOptions);
    const responseData = await response.text();

    const isJson = response.headers
      .get("content-type")
      ?.includes("application/json");
    const responseHeaders = new Headers();
    responseHeaders.set(
      "content-type",
      isJson ? "application/json" : "text/plain",
    );

    let responseJson: { jwtToken?: string } | undefined;
    if (isJson && responseData) {
      try {
        responseJson = JSON.parse(responseData);
      } catch {
        // Preserve the backend response even if it incorrectly labels invalid JSON.
      }
    }

    const nextResponse = new NextResponse(responseData, {
      status: response.status,
      headers: responseHeaders,
    });
    if (responseJson?.jwtToken) {
      nextResponse.cookies.set("jwtToken", responseJson.jwtToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
      });
    }

    return nextResponse;
  } catch (error) {
    console.error(`Proxy error for ${method} ${url}:`, error);
    return NextResponse.json(
      { message: "Backend server is not available" },
      { status: 503 },
    );
  }
}

export async function GET(request: NextRequest) {
  return proxyRequest(request, "GET");
}

export async function POST(request: NextRequest) {
  return proxyRequest(request, "POST");
}

export async function PUT(request: NextRequest) {
  return proxyRequest(request, "PUT");
}

export async function DELETE(request: NextRequest) {
  return proxyRequest(request, "DELETE");
}

export async function PATCH(request: NextRequest) {
  return proxyRequest(request, "PATCH");
}
