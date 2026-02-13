import { OAuth2Client } from "google-auth-library";

<<<<<<< HEAD
const clientId = process.env.GOOGLE_CLIENTID;
=======
const clientId =
  "261148926124-fbnan9coqk7aqkdnnu7jo0ih1jkklg3k.apps.googleusercontent.com";
>>>>>>> 48919e5d0164543e855841908a1113b5be55d8d8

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
