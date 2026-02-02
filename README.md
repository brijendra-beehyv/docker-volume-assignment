## Backup and restore a volume
- Start the container using.
``` sh
docker compose -f docker-compose.yaml up -d
```

- Go to the http://localhost:3000 and enter some data

- Perform backup using.
```sh
sh ./scripts/backup.sh
```

- Stop the container and remove volume using.
```sh
docker compose -f docker-compose.yaml down -v
```

- Now, start the container again using freshly created volume.
```sh
docker compose -f docker-compose.yaml down -v
```

- Restore the container using
``` sh
sh ./scripts/restore.sh
```

- visit http://localhost:3000 to check if data is restored.


### Folder structure
``` sh
├── docker-compose.yaml
├── Dockerfile
├── index.js
├── package.json
└── scripts
    ├── backup.sh   # cmd to backup volume
    └── restore.sh  # cmd to restore volume
```