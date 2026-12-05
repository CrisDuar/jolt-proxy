export const configCORS = {
  origin: ['https://example.com', 'https://example.org'],
  allowMethods: ['POST', 'GET', 'OPTIONS'],
  maxAge: 600,
  credentials: true,
}

export const configIpRestriction = {
  denyList: [],
  allowList: ['*'],
}

export const allowDeleteMethods = true;