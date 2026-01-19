import { OAuth2Client } from "google-auth-library";

const clientId =
  "261148926124-fbnan9coqk7aqkdnnu7jo0ih1jkklg3k.apps.googleusercontent.com";

const client = new OAuth2Client({
  clientId,
});

export async function verifyIdToken(idToken) {
  const loginTicket = await client.verifyIdToken({
    idToken,
    audience: clientId,
  });

  const userData = loginTicket.getPayload();
  return userData;
}
