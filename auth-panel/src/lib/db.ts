// Simple stateless token storage mapping for SSO
export const authStoreDb = {
  generateAuthCode: (userData: any, redirectUri: string) => {
    if (!userData || typeof userData !== "object") {
      throw new Error("Invalid user data provided for auth code generation. Mock logins are disabled.");
    }

    const payload = JSON.stringify({ user: userData, redirectUri, exp: Date.now() + 10 * 60 * 1000 });
    return "CODE_" + Buffer.from(payload).toString("base64url");
  },

  exchangeCodeForToken: (code: string, redirectUri: string) => {
    if (!code.startsWith("CODE_")) return null;
    try {
      const payloadStr = Buffer.from(code.substring(5), "base64url").toString("utf8");
      const payload = JSON.parse(payloadStr);

      if (payload.exp < Date.now()) {
        return null;
      }

      const tokenPayload = JSON.stringify({ user: payload.user, exp: Date.now() + 24 * 60 * 60 * 1000 });
      return "TOKEN_" + Buffer.from(tokenPayload).toString("base64url");
    } catch (e) {
      return null;
    }
  },

  getUserByToken: (token: string) => {
    console.log("[DB] getUserByToken called with token:", token);
    if (!token.startsWith("TOKEN_")) {
      console.log("[DB] token does not start with TOKEN_");
      return null;
    }
    try {
      const payloadStr = Buffer.from(token.substring(6), "base64url").toString("utf8");
      console.log("[DB] Decoded payloadStr:", payloadStr);
      const payload = JSON.parse(payloadStr);

      if (payload.exp < Date.now()) {
        console.log("[DB] token expired");
        return null;
      }
      return payload.user;
    } catch (e) {
      console.log("[DB] Error decoding token:", e);
      return null;
    }
  }
};
