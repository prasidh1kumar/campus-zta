#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <sys/socket.h>
#include <linux/if_tun.h>
#include <sys/ioctl.h>
#include <net/if.h>
#include <fcntl.h>

int alloc_tun(char *dev) {
    struct ifreq ifr;
    int fd, err;
    if( (fd = open("/dev/net/tun", O_RDWR)) < 0 ) return -1;
    memset(&ifr, 0, sizeof(ifr));
    ifr.ifr_flags = IFF_TUN | IFF_NO_PI;
    strncpy(ifr.ifr_name, dev, IFNAMSIZ);
    if( (err = ioctl(fd, TUNSETIFF, (void *) &ifr)) < 0 ){
        close(fd);
        return err;
    }
    return fd;
}

int main() {
    char tun_name[IFNAMSIZ] = "tun0";
    int tun_fd = alloc_tun(tun_name);
    
    if (tun_fd < 0) {
        perror("Failed to create TUN interface. Run with sudo.");
        exit(1);
    }

    printf("[ZTA CORE] Server Listening on tun0...\n");
    printf("[ZTA CORE] Policy: Never Trust, Always Verify.\n");

    while(1) {
        // Here you would implement the 6-step handshake and packet forwarding
        sleep(10); 
    }
    return 0;
}
