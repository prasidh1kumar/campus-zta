CC=gcc
CFLAGS=-Wall

all: ztaserver ztaclient

ztaserver: ztaserver.c
	$(CC) $(CFLAGS) -o ztaserver ztaserver.c

ztaclient: ztaclient.c
	$(CC) $(CFLAGS) -o ztaclient ztaclient.c

clean:
	rm -f ztaserver ztaclient
