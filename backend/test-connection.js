import { promises as dns } from 'dns';
import net from 'net';

async function checkPort(host, port) {
    return new Promise((resolve) => {
        const socket = new net.Socket();
        socket.setTimeout(5000);
        socket.on('connect', () => {
            socket.destroy();
            resolve(true);
        });
        socket.on('timeout', () => {
            socket.destroy();
            resolve(false);
        });
        socket.on('error', () => {
            socket.destroy();
            resolve(false);
        });
        socket.connect(port, host);
    });
}

async function checkConnectivity() {
    const host = "cluster0.0xw9np1.mongodb.net";
    console.log(`--- Diagnosing Connectivity for: ${host} ---`);

    // 1. DNS Resolution (SRV)
    console.log("\n1. Checking DNS Resolution (SRV Record)...");
    let nodes = [];
    try {
        const srv = await dns.resolveSrv(`_mongodb._tcp.${host}`);
        nodes = srv;
        srv.forEach(record => {
            console.log(`   [SUCCESS] Found node: ${record.name}:${record.port}`);
        });
    } catch (e) {
        console.log(`   [FAILURE] SRV Resolution failed: ${e.message}`);
    }

    // 2. DNS TXT Resolution
    console.log("\n2. Checking DNS TXT Resolution...");
    try {
        const txt = await dns.resolveTxt(host);
        txt.forEach(record => {
            console.log(`   [SUCCESS] TXT Record: ${record}`);
        });
    } catch (e) {
        console.log(`   [FAILURE] TXT Resolution failed: ${e.message}`);
    }

    // 3. TCP Port Check
    if (nodes.length > 0) {
        console.log("\n3. Checking TCP Port 27017 connectivity to nodes...");
        for (const node of nodes) {
            const reachable = await checkPort(node.name, node.port);
            if (reachable) {
                console.log(`   [SUCCESS] Reachable: ${node.name}:${node.port}`);
            } else {
                console.log(`   [FAILURE] Unreachable: ${node.name}:${node.port} (Check Firewall/IP Whitelist)`);
            }
        }
    }
}

checkConnectivity();


