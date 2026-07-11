import NextAuth, { NextAuthOptions } from "next-auth";

export const authOptions: NextAuthOptions = {
  providers: [
    {
      id: "auth-service",
      name: "Auth Service",
      type: "oauth",
      version: "2.0",
      authorization: {
        url: `${process.env.NEXT_PUBLIC_AUTH_URL || "http://localhost:3003"}/api/oauth/authorize`,
        params: { scope: "profile email" }
      },
      idToken: false,
      token: `${process.env.NEXT_PUBLIC_AUTH_URL || "http://localhost:3003"}/api/oauth/token`,
      userinfo: `${process.env.NEXT_PUBLIC_AUTH_URL || "http://localhost:3003"}/api/oauth/userinfo`,
      clientId: "developer-panel",
      clientSecret: "secret", // Not strictly needed for this local mock, but required by NextAuth typings usually
      profile(profile) {
        return {
          id: profile.sub,
          name: profile.name,
          email: profile.email,
          image: profile.picture,
          role: profile.role,
        };
      },
    }
  ],
  cookies: {
    sessionToken: {
      name: "devcraft-developer.session-token",
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: false,
      },
    },
  },
  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        token.role = user.role;
      }
      if (account) {
        token.accessToken = account.access_token;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        // @ts-ignore
        session.user.role = token.role;
        // @ts-ignore
        session.user.id = token.sub;
        // @ts-ignore
        session.accessToken = token.accessToken;
      }
      return session;
    },
    async redirect({ url, baseUrl }) {
      // Allows relative callback URLs
      if (url.startsWith("/")) return `${baseUrl}${url}`;
      // Allows callback URLs on the same origin
      if (new URL(url).origin === baseUrl) return url;
      // Allow redirects to the auth-panel
      const protocol = baseUrl.startsWith("https") ? "https" : "http";
      const rawAuthUrl = process.env.NEXT_PUBLIC_AUTH_URL || "http://localhost:3003";
      const authUrl = rawAuthUrl.includes("://") ? rawAuthUrl : `${protocol}://${rawAuthUrl}`;
      if (url.startsWith(authUrl)) return url;
      return baseUrl;
    }
  },
  pages: {
    signIn: "/login",
  },
  secret: "devcraft_secret_key_client",
};

import { NextRequest } from "next/server";

const handler = (req: NextRequest, ctx: any) => {
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || "";
  const proto = req.headers.get("x-forwarded-proto") || "http";
  
  if (host && !process.env.NEXTAUTH_URL) {
    process.env.NEXTAUTH_URL = `${proto}://${host}`;
  } else if (process.env.NEXTAUTH_URL && !process.env.NEXTAUTH_URL.startsWith("http")) {
    process.env.NEXTAUTH_URL = `${proto}://${process.env.NEXTAUTH_URL}`;
  }

  // Clone and dynamically configure authOptions for this request
  const dynamicAuthOptions = {
    ...authOptions,
    providers: authOptions.providers.map(provider => {
      if (provider.id === "auth-service") {
        const rawAuthUrl = process.env.NEXT_PUBLIC_AUTH_URL || "http://localhost:3003";
        const authUrl = rawAuthUrl.includes("://") ? rawAuthUrl : `${proto}://${rawAuthUrl}`;
        
        return {
          ...provider,
          authorization: {
            // @ts-ignore
            ...provider.authorization,
            url: `${authUrl}/api/oauth/authorize`,
          },
          token: `${authUrl}/api/oauth/token`,
          userinfo: `${authUrl}/api/oauth/userinfo`,
        };
      }
      return provider;
    }),
  };

  return NextAuth(dynamicAuthOptions)(req, ctx);
};

export { handler as GET, handler as POST };
