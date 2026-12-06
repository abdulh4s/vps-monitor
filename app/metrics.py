
from pathlib import Path
import platform
import time

import psutil


BOOT_TIME = psutil.boot_time()
HOST_HOSTNAME_FILE = Path("/etc/host_hostname")


def get_system_metrics() -> dict:
    memory = psutil.virtual_memory()
    disk = psutil.disk_usage("/")

    host_hostname = (
        HOST_HOSTNAME_FILE.read_text().strip()
        if HOST_HOSTNAME_FILE.is_file()
        else platform.node()
    )

    return {
        "hostname": host_hostname,
        "cpu": {
            "usage_percent": psutil.cpu_percent(interval=0.5),
            "logical_cores": psutil.cpu_count(),
        },
        "memory": {
            "used_bytes": memory.used,
            "total_bytes": memory.total,
            "usage_percent": memory.percent,
        },
        "disk": {
            "used_bytes": disk.used,
            "total_bytes": disk.total,
            "usage_percent": disk.percent,
        },
        "uptime_seconds": int(time.time() - BOOT_TIME),
    }
