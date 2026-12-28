const transientDnsCodes = new Set(['ESERVFAIL', 'EAI_AGAIN', 'ETIMEOUT', 'ETIMEDOUT', 'ENOTFOUND']);

export function isTransientConnectionFailure(error) {
  if (!error || typeof error !== 'object') return false;
  if (transientDnsCodes.has(error.code)) return true;
  if (error.name === 'MongoNetworkTimeoutError') return true;
  if (error.name === 'MongoServerSelectionError' && error.reason?.servers) {
    const errors = [...error.reason.servers.values()].map((server) => server.error).filter(Boolean);
    if (errors.length) return errors.every(isTransientConnectionFailure);
  }
  return isTransientConnectionFailure(error.cause);
}

export async function retryMongoConnection(operation, wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await operation();
    } catch (error) {
      if (attempt >= 3 || !isTransientConnectionFailure(error)) throw error;
      console.warn(`MongoDB DNS or network timeout; retrying connection (${attempt}/2).`);
      await wait(attempt * 500);
    }
  }
}
