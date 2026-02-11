function isTokenValid(decodedToken) {
    if (!decodedToken?.exp) return false;
    const nowInUnix = Math.floor(Date.now() / 1000);
    return decodedToken.exp > nowInUnix;
}

export default isTokenValid;
