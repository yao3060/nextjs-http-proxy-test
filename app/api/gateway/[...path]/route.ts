import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

const API_BASE = "https://www.yaoyingying.com/wp-json";

const METHODS_WITH_BODY = ["POST", "PUT", "PATCH"];

async function handleRequest(req: NextRequest, path: string[]) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  // Include search parameters when forwarding
  const searchParams = req.nextUrl.search;
  const targetUrl = `${API_BASE}/${path.join("/")}${searchParams}`;

  console.warn(`Forwarding request to ${targetUrl}`);

  // Prepare headers. Only add Authorization if a token exists.
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    "User-Agent": "NextAuth-Gateway",
  };

  if (token && (token as any).accessToken) {
    (headers as any)["Authorization"] = `Bearer ${(token as any).accessToken}`;
  }

  try {
    const response = await fetch(targetUrl, {
      method: req.method,
      headers,
      body: METHODS_WITH_BODY.includes(req.method) ? (req as any).body : undefined,
      // Duplex stream is required for Node.js versions 18+ when forwarding a request body.
      ...(METHODS_WITH_BODY.includes(req.method) && { duplex: "half" as any }),
    });

    if (response.status === 204) {
      return new NextResponse(null, { status: 204 });
    }

    const data = await response.json();

    if (!response.ok) {
      console.error("API Gateway Error:", data);
      return new NextResponse(JSON.stringify(data), { status: response.status });
    }

    return new NextResponse(JSON.stringify(data), {
      status: response.status,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("Gateway internal error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

export async function GET(req: NextRequest, { params }: { params: { path: string[] } }) {
  return handleRequest(req, params.path);
}
export async function POST(req: NextRequest, { params }: { params: { path: string[] } }) {
  return handleRequest(req, params.path);
}
export async function PUT(req: NextRequest, { params }: { params: { path: string[] } }) {
  return handleRequest(req, params.path);
}
export async function DELETE(req: NextRequest, { params }: { params: { path: string[] } }) {
  return handleRequest(req, params.path);
}
export async function PATCH(req: NextRequest, { params }: { params: { path: string[] } }) {
  return handleRequest(req, params.path);
}
export async function HEAD(req: NextRequest, { params }: { params: { path: string[] } }) {
  return handleRequest(req, params.path);
}
export async function OPTIONS(req: NextRequest, { params }: { params: { path: string[] } }) {
  return handleRequest(req, params.path);
}
