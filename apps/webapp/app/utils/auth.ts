// app/utils/auth.ts 
import {
  CognitoUser,
  AuthenticationDetails,
  CognitoUserPool,
  CognitoUserSession,
} from "amazon-cognito-identity-js"
import { removeAuthTokenCookie } from "@/app/utils/onboarding"

const poolData = {
  UserPoolId: process.env.NEXT_PUBLIC_COGNITO_USER_POOL_ID!,
  ClientId: process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID!,
}

const userPool = new CognitoUserPool(poolData)

export const loginUserCognito = (
  email: string,
  password: string,
  newPassword?: string
) => {
  return new Promise<{ success: boolean; message: string; tokens?: any }>(
    (resolve, reject) => {
      const user = new CognitoUser({ Username: email, Pool: userPool })
      const authDetails = new AuthenticationDetails({
        Username: email,
        Password: password,
      })

      user.authenticateUser(authDetails, {
        onSuccess: (result) => {
          const tokens = {
            AccessToken: result.getAccessToken().getJwtToken(),
            IdToken: result.getIdToken().getJwtToken(),
            RefreshToken: result.getRefreshToken()?.getToken(),
          }
          resolve({
            success: true,
            message: "Login successful",
            tokens,
          })
        },
        onFailure: (err) => {
          reject(err)
        },
        newPasswordRequired: (userAttributes) => {
          if (!newPassword) {
            resolve({
              success: false,
              message: "NEW_PASSWORD_REQUIRED",
            })
            return
          }

          delete userAttributes.email_verified
          delete userAttributes.email // 👈 remove immutable field

          if (!userAttributes.name || userAttributes.name.trim() === "") {
            userAttributes.name = "User"
          }

          user.completeNewPasswordChallenge(newPassword, userAttributes, {
            onSuccess: (result) => {
              const tokens = {
                AccessToken: result.getAccessToken().getJwtToken(),
                IdToken: result.getIdToken().getJwtToken(),
                RefreshToken: result.getRefreshToken()?.getToken(),
              }
              resolve({
                success: true,
                message: "Password updated successfully",
                tokens,
              })
            },
            onFailure: (err) => reject(err),
          })
        },
      })
    }
  )
}

export function refreshCognitoToken(): Promise<CognitoUserSession> {
  return new Promise((resolve, reject) => {
    const user: CognitoUser | null = userPool.getCurrentUser()

    if (!user) return reject("No current user found")

    user.getSession((err: any, session: CognitoUserSession | null) => {
      if (err || !session) return reject("No valid session found")

      if (session.isValid()) {
        resolve(session)
        return
      }

      const refreshToken = session.getRefreshToken()
      if (!refreshToken) return reject("No refresh token available")

      user.refreshSession(
        refreshToken,
        (err: any, newSession: CognitoUserSession | null) => {
          if (err || !newSession) reject(err || "Failed to refresh session")
          else resolve(newSession)
        }
      )
    })
  })
}

export function logoutCognitoUser(): void {
  const user: CognitoUser | null = userPool.getCurrentUser()
  if (!user) {
    console.warn("No user is currently logged in")
    removeAuthTokenCookie()
    return
  }

  user.signOut()
  removeAuthTokenCookie()
  console.log("User logged out successfully")
}




// ------------------------------
// AUTH CHECK
// ------------------------------
export async function isAuthenticated(): Promise<boolean> {
  const token = await getIdToken();
  return token !== null;
}






export function getIdToken(): Promise<string | null> {
  return new Promise((resolve, reject) => {
    const user: CognitoUser | null = userPool.getCurrentUser();

    if (!user) {
      console.warn("No user is currently logged in");
      resolve(null);
      return;
    }

    user.getSession((err:any, session:any) => {
      if (err) {
        console.error("Failed to get session", err);
        reject(err);
        return;
      }

      if (!session?.isValid()) {
        console.warn("Session is not valid");
        resolve(null);
        return;
      }

      const idToken = session.getIdToken().getJwtToken();
      resolve(idToken);
    });
  });
}





// // app/utils/auth.ts (CLIENT ONLY)
// "use client";

// import {
//   CognitoUser,
//   AuthenticationDetails,
//   CognitoUserPool,
//   CognitoUserSession,
// } from "amazon-cognito-identity-js";

// const poolData = {
//   UserPoolId: process.env.NEXT_PUBLIC_COGNITO_USER_POOL_ID!,
//   ClientId: process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID!,
// };

// const userPool = new CognitoUserPool(poolData);

// // ------------------------------
// // LOGIN
// // ------------------------------
// export const loginUserCognito = (
//   email: string,
//   password: string,
//   newPassword?: string
// ) => {
//   return new Promise<{ success: boolean; message: string; tokens?: any }>(
//     (resolve, reject) => {
//       const user = new CognitoUser({ Username: email, Pool: userPool });
//       const auth = new AuthenticationDetails({ Username: email, Password: password });

//       user.authenticateUser(auth, {
//         onSuccess: (result) => {
//           resolve({
//             success: true,
//             message: "Login successful",
//             tokens: {
//               AccessToken: result.getAccessToken().getJwtToken(),
//               IdToken: result.getIdToken().getJwtToken(),
//               RefreshToken: result.getRefreshToken()?.getToken(),
//             },
//           });
//         },

//         onFailure: (err) => reject(err),

//         newPasswordRequired: (attrs) => {
//           if (!newPassword) {
//             resolve({ success: false, message: "NEW_PASSWORD_REQUIRED" });
//             return;
//           }

//           delete attrs.email_verified;
//           delete attrs.email;

//           user.completeNewPasswordChallenge(newPassword, attrs, {
//             onSuccess: (result) => {
//               resolve({
//                 success: true,
//                 message: "Password updated",
//                 tokens: {
//                   AccessToken: result.getAccessToken().getJwtToken(),
//                   IdToken: result.getIdToken().getJwtToken(),
//                   RefreshToken: result.getRefreshToken()?.getToken(),
//                 },
//               });
//             },
//             onFailure: reject,
//           });
//         },
//       });
//     }
//   );
// };

// // ------------------------------
// // REFRESH TOKEN
// // ------------------------------
// export function refreshCognitoToken(): Promise<CognitoUserSession> {
//   return new Promise((resolve, reject) => {
//     const user = userPool.getCurrentUser();
//     if (!user) return reject("No current user");

//     user.getSession((err, session : CognitoUserSession | null) => {
//       if (err || !session) return reject("Invalid session");

//       if (session.isValid()) {
//         resolve(session);
//         return;
//       }

//       const refreshToken = session.getRefreshToken();
//       if (!refreshToken) return reject("No refresh token");

//       user.refreshSession(refreshToken, (err, newSession) => {
//         if (err || !newSession) reject(err);
//         else resolve(newSession);
//       });
//     });
//   });
// }

// // ------------------------------
// // GET ID TOKEN (auto refresh)
// // ------------------------------
// export function getIdToken(): Promise<string | null> {
//   return new Promise((resolve) => {
//     const user = userPool.getCurrentUser();
//     if (!user) return resolve(null);

//     user.getSession((err, session) => {
//       if (err || !session) return resolve(null);

//       if (session.isValid()) {
//         resolve(session.getIdToken().getJwtToken());
//       } else {
//         refreshCognitoToken()
//           .then((newSession) => {
//             resolve(newSession?.getIdToken().getJwtToken() ?? null);
//           })
//           .catch(() => resolve(null));
//       }
//     });
//   });
// }

// // ------------------------------
// // AUTH CHECK
// // ------------------------------
// export async function isAuthenticated(): Promise<boolean> {
//   const token = await getIdToken();
//   return token !== null;
// }

// // ------------------------------
// // LOGOUT
// // ------------------------------
// export function logoutCognitoUser() {
//   const user = userPool.getCurrentUser();
//   if (user) user.signOut();
// }
