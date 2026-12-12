export const PAYMENT_PROVIDER = Symbol('PAYMENT_PROVIDER');
export function readPaymentConfiguration(env = process.env) {
    const provider = env.PAYMENT_PROVIDER ?? 'paystack';
    const demoMode = env.PAYMENT_DEMO_MODE === 'true';
    if (provider !== 'paystack' && provider !== 'mock')
        throw new Error('PAYMENT_PROVIDER must be either paystack or mock');
    if (env.PAYMENT_DEMO_MODE !== undefined &&
        env.PAYMENT_DEMO_MODE !== 'true' &&
        env.PAYMENT_DEMO_MODE !== 'false')
        throw new Error('PAYMENT_DEMO_MODE must be true or false');
    if (provider === 'mock' && !demoMode)
        throw new Error('Mock payments require PAYMENT_DEMO_MODE=true');
    if (provider === 'paystack' && demoMode)
        throw new Error('PAYMENT_DEMO_MODE=true requires PAYMENT_PROVIDER=mock');
    if (provider === 'mock') {
        const demoUrl = env.PAYMENT_DEMO_DATABASE_URL;
        if (!demoUrl)
            throw new Error('Mock payments require PAYMENT_DEMO_DATABASE_URL');
        if (env.DATABASE_URL && sameDatabase(env.DATABASE_URL, demoUrl))
            throw new Error('Mock payments require a database separate from DATABASE_URL');
    }
    return { provider, demoMode };
}
export function paymentProviderName(configuration = readPaymentConfiguration()) {
    return configuration.provider === 'mock' ? 'MOCK' : 'PAYSTACK';
}
export function runtimeDatabaseUrl(env = process.env) {
    const configuration = readPaymentConfiguration(env);
    return configuration.provider === 'mock' ? env.PAYMENT_DEMO_DATABASE_URL : env.DATABASE_URL;
}
function sameDatabase(first, second) {
    try {
        const left = new URL(first);
        const right = new URL(second);
        const leftProject = supabaseProjectReference(left);
        const rightProject = supabaseProjectReference(right);
        if (leftProject && rightProject && leftProject === rightProject)
            return true;
        return (left.hostname.toLowerCase() === right.hostname.toLowerCase() &&
            left.pathname === right.pathname);
    }
    catch {
        return first === second;
    }
}
function supabaseProjectReference(connection) {
    const direct = connection.hostname.match(/^db\.([^.]+)\.supabase\.co$/i)?.[1];
    if (direct)
        return direct.toLowerCase();
    const poolerUser = decodeURIComponent(connection.username).match(/^postgres\.([^.]+)$/i)?.[1];
    return poolerUser?.toLowerCase();
}
//# sourceMappingURL=payment-provider.js.map