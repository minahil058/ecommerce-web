import dns.resolver
import socket

def check_connectivity():
    host = "cluster0.0xw9np1.mongodb.net"
    print(f"--- Diagnosing Connectivity for: {host} ---")
    
    # 1. DNS Resolution
    print("\n1. Checking DNS Resolution (SRV Record)...")
    try:
        srv_records = dns.resolver.resolve(f"_mongodb._tcp.{host}", 'SRV')
        for record in srv_records:
            print(f"   [SUCCESS] Found node: {record.target}:{record.port}")
    except Exception as e:
        print(f"   [FAILURE] SRV Resolution failed: {e}")

    # 2. DNS TXT Resolution (The frequent culprit for ETIMEOUT)
    print("\n2. Checking DNS TXT Resolution...")
    try:
        txt_records = dns.resolver.resolve(host, 'TXT')
        for record in txt_records:
            print(f"   [SUCCESS] TXT Record: {record}")
    except Exception as e:
        print(f"   [FAILURE] TXT Resolution failed: {e}")

    # 3. Port Check (Standard MongoDB Port)
    print("\n3. Checking Port 27017 connectivity...")
    try:
        # We need a specific node address from SRV, but let's try a generic check
        # Usually, if SRV fails, we can't get the nodes.
        pass
    except Exception as e:
        print(f"   [FAILURE] Port check failed: {e}")

if __name__ == "__main__":
    check_connectivity()
