export const authConfig = {
    clientId: 'pkce-client',
    authorizationEndpoint: 'http://localhost:9080/realms/learning/protocol/openid-connect/auth',
    tokenEndpoint: 'http://localhost:9080/realms/learning/protocol/openid-connect/token',
    logoutEndpoint: 'http://localhost:9080/realms/learning/protocol/openid-connect/logout',
    redirectUri: 'http://localhost:5173',
    logoutRedirect: 'http://localhost:5173',
    scope: 'openid profile email offline_access',
    onRefreshTokenExpire: (event) => event.logIn()
}