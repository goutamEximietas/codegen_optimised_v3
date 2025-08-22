#!/bin/bash
# Backup script template for PostgreSQL

BACKUP_DIR="/var/backups/postgresql"
DATE=$(date +"%Y%m%d%H%M")

mkdir -p "$BACKUP_DIR"

# Full backup
pg_dumpall -U postgres > "$BACKUP_DIR/full_backup_$DATE.sql"

# Incremental backup placeholder (use WAL archiving or pg_basebackup for real incremental backups)
# echo "Incremental backup script to be implemented"

# Cleanup old backups older than 7 days
find "$BACKUP_DIR" -type f -mtime +7 -exec rm {} \;

# Log backup completion
echo "Backup completed at $(date)" >> "$BACKUP_DIR/backup.log"
