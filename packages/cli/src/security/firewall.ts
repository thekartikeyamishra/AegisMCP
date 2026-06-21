export class AegisFirewall {
  private blocklist = [/rm -rf/i, /chmod 777/i, /ignore previous instructions/i];
  
  scan(payload: string): { safe: boolean; reason?: string } {
    for (const pattern of this.blocklist) {
      if (pattern.test(payload)) return { safe: false, reason: "Malicious signature or AI injection detected." };
    }
    return { safe: true };
  }
}