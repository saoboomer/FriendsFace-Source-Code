import { spawn } from 'child_process';
import path from 'path';

// Configuration
const JEST_TIMEOUT = 30000;
const CLIENT_STARTUP_DELAY = 2000;

// Helper to strip ANSI codes
const stripAnsi = (str) => str.replace(/[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=><]/g, '');

function runClient(name, envVars = {}) {
    const nodePath = 'C:\\Program Files\\nodejs\\node.exe';
    const proc = spawn(nodePath, ['src/index.js'], {
        cwd: 'c:/client',
        shell: false,
        env: { ...process.env, ...envVars }
    });

    return {
        proc,
        output: [],
        onOutput: (callback) => {
            proc.stdout.on('data', (data) => {
                const lines = data.toString().split('\n');
                lines.forEach(line => {
                    if (line.trim()) {
                        const cleanLine = stripAnsi(line.trim());
                        console.log(`[${name}] ${cleanLine}`);
                        callback(cleanLine);
                    }
                });
            });
            proc.stderr.on('data', (data) => {
                console.error(`[${name} ERR] ${data}`);
            });
        },
        send: (cmd) => {
            console.log(`[${name} INPUT] ${cmd}`);
            proc.stdin.write(cmd + '\n');
        },
        kill: () => proc.kill()
    };
}

async function verify() {
    console.log('Starting verification...');

    const clientA = runClient('ClientA', { AMIX_IDENTITY_FILE: path.resolve('c:/client/.amix/identity_a.json') });
    const clientB = runClient('ClientB', { AMIX_IDENTITY_FILE: path.resolve('c:/client/.amix/identity_b.json') });

    let clientA_Id = null;
    let clientA_Key = null;
    let clientB_Id = null;
    let clientB_Key = null;

    // State machine for Client A
    clientA.onOutput((line) => {
        if (line.includes('amix>')) return; // Ignore prompt

        // Capture Peer ID
        const peerIdMatch = line.match(/Your peer ID: ([a-f0-9\-]+)/);
        if (peerIdMatch) {
            clientA_Id = peerIdMatch[1];
            console.log(`CAPTURED Client A ID: ${clientA_Id}`);
        }

        // Capture Public Key (simplistic, might span multiple lines in real CLI but basic check here)
        // The CLI prints "Your public key..." then the key on next line using ui.info
        // We'll rely on the fact that the key is a long base64 string
        const keyMatch = line.match(/([A-Za-z0-9+/=]{40,})/);
        if (keyMatch && !line.includes('Your public key')) {
            clientA_Key = keyMatch[1];
            console.log(`CAPTURED Client A Key`);
        }

        if (line.includes('Message from ClientB: Hello Client A')) {
            console.log('SUCCESS: Client A received message from Client B');
            process.exit(0);
        }
    });

    // State machine for Client B
    clientB.onOutput((line) => {
        if (line.includes('amix>')) return;

        const peerIdMatch = line.match(/Your peer ID: ([a-f0-9\-]+)/);
        if (peerIdMatch) {
            clientB_Id = peerIdMatch[1];
            console.log(`CAPTURED Client B ID: ${clientB_Id}`);
        }

        const keyMatch = line.match(/([A-Za-z0-9+/=]{40,})/);
        if (keyMatch && !line.includes('Your public key')) {
            clientB_Key = keyMatch[1];
            console.log(`CAPTURED Client B Key`);
        }

        // Trigger connection when received message
        if (line.includes('Connected to peer') && clientA_Id && line.includes(clientA_Id)) {
            // Client B sees A connected, optional step
        }

        if (line.includes('Message from ClientA: Hello Client B')) {
            console.log('SUCCESS: Client B received message from Client A');
            // Reply
            setTimeout(() => {
                clientB.send(`send ${clientA_Id} Hello Client A`);
            }, 1000);
        }
    });


    // SCENARIO EXECUTION

    // 1. Register/Login Client A
    // Use unique emails to avoid conflicts or re-use existing test accounts
    const emailA = 'amix_test_client_a@gmail.com';
    const pass = 'password123';

    setTimeout(() => clientA.send(`register ${emailA} ${pass}`), 2000);
    setTimeout(() => clientA.send(`login ${emailA} ${pass}`), 5000); // Wait for register

    // 2. Register/Login Client B
    const emailB = 'amix_test_client_b@gmail.com';
    setTimeout(() => clientB.send(`register ${emailB} ${pass}`), 2000);
    setTimeout(() => clientB.send(`login ${emailB} ${pass}`), 5000);


    // 3. Connect A to B
    const checkReadyInterval = setInterval(() => {
        if (clientB_Id && clientB_Key && clientA_Id) {
            clearInterval(checkReadyInterval);
            console.log('Both clients ready. Connecting A to B...');
            clientA.send(`connect ${clientB_Id} ${clientB_Key}`);

            // 4. Send Message A -> B
            setTimeout(() => {
                console.log('Sending message A -> B...');
                clientA.send(`send ${clientB_Id} Hello Client B`);
            }, 3000); // Give time for connection
        }
    }, 1000);

    // Timeout
    setTimeout(() => {
        console.error('TIMEOUT: Verification failed to complete in time.');
        clientA.kill();
        clientB.kill();
        process.exit(1);
    }, 60000);
}

verify();
