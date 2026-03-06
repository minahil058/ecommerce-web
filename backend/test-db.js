import dns from 'dns';
import { promisify } from 'util';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const resolveSrv = promisify(dns.resolveSrv);
const resolveTxt = promisify(dns.resolveTxt);

async function debugConnection() {
    const uri = process.env.MONGODB_URI;
    console.log('--- Database Debugger ---');
    console.log('URI detected:', uri ? uri.substring(0, 20) + '...' : 'NONE');

    if (!uri) {
        console.error('❌ MONGODB_URI is missing in .env');
        return;
    }

    try {
        const host = uri.split('@')[1].split('/')[0].split('?')[0];
        console.log(`Checking DNS for host: ${host}`);

        if (uri.startsWith('mongodb+srv')) {
            console.log('Attempting SRV record lookup...');
            const srvRecords = await resolveSrv(`_mongodb._tcp.${host}`);
            console.log('✅ SRV Records found:', srvRecords.length);

            const txtRecords = await resolveTxt(host);
            console.log('✅ TXT Records found (for settings):', txtRecords.length);
        } else {
            console.log('Standard connection string detected, skip SRV check.');
        }

        console.log('Attempting actual Mongoose connection (10s timeout)...');
        await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 10000,
        });
        console.log('✅ SUCCESS! Connection established.');
        await mongoose.disconnect();
    } catch (err) {
        console.error('❌ DEBUG FAILED');
        console.error('Error Code:', err.code);
        console.error('Message:', err.message);

        if (err.code === 'ETIMEOUT' || err.message.includes('queryTxt ETIMEOUT')) {
            console.warn('\n💡 SUGGESTION: This is usually a DNS blocking issue (common with some ISPs or routers).');
            console.warn('1. Try switching to the "Standard Connection String" in Atlas (version 2.2.12 or later format).');
            console.warn('2. Try changing your computer DNS to Google (8.8.8.8) or Cloudflare (1.1.1.1).');
            console.warn('3. Ensure your Firewall allows outgoing traffic on port 27017.');
        }
    }
}

debugConnection();
