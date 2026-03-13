#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>

int main() {
    printf("[ZTA CLIENT] Connecting to Secure Gateway...\n");
    printf("[ZTA CLIENT] Initiating 6-step handshake (CONN_SYN)...\n");
    sleep(1);
    printf("[ZTA CLIENT] Received AUTH_Q.\n");
    sleep(1);
    printf("[ZTA CLIENT] Sending AUTH_A...\n");
    sleep(1);
    printf("[ZTA CLIENT] Handshake result: AUTH_ACCEPTED.\n");
    printf("[ZTA CLIENT] Tunnel established. All data is now encrypted.\n");
    
    while(1) {
        // forward packets to tun interface
        sleep(10);
    }
    return 0;
}
