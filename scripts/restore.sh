# attach source volume
# attach backup volume
# extract the data into source volume

docker run --rm \
-v story-data:/app/data \
-v story-data-backup:/app/backup \
ubuntu \
tar xvf /app/backup/backup.tar
