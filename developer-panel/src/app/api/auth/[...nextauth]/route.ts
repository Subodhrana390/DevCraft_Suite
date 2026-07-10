import NextAuth, { NextAuthOptions } from "next-auth";

export const authOptions: NextAuthOptions = {
  providers: [
    {
      id: "auth-service",
      name: "Auth Service",
      type: "oauth",
      version: "2.0",
      authorization: {
        url: "http://localhost:3003/api/oauth/authorize",
        params: { scope: "profile email" }
      },
      idToken: false,
      token: "http://localhost:3003/api/oauth/token",
      userinfo: "http://localhost:3003/api/oauth/userinfo",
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
      if (url.startsWith("http://localhost:3003")) return url;
      return baseUrl;
    }
  },
  pages: {
    signIn: "/login",
  },
  secret: "devcraft_secret_key_client",
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
