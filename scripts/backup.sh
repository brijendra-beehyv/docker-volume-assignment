# got idea from
# https://docs.docker.com/engine/storage/volumes/#back-up-restore-or-migrate-data-volumes

# performing backup using temporary ubuntu container 
# attach source volume
# attach backup volume
# compress the data and store in backup volume

docker run --rm \
-v story-data:/app/data \
-v story-data-backup:/app/backup \
ubuntu \
tar cvf /app/backup/backup.tar /app/data
